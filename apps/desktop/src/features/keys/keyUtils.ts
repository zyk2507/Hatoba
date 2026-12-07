import type { KeyView } from "@/ipc/types";

const algorithmNames: Record<KeyView["algorithm"], string> = {
  ed25519: "ED25519",
  ecdsa: "ECDSA",
  rsa: "RSA",
  ml_dsa44_ed25519: "ML-DSA-44 + Ed25519",
  ml_dsa87_p384: "ML-DSA-87 + P-384",
};

export function keyAlgoName(algorithm: KeyView["algorithm"]): string {
  return algorithmNames[algorithm];
}

export function keyTypeLabel(k: Pick<KeyView, "algorithm" | "bits">): string {
  const name = keyAlgoName(k.algorithm);
  if (k.bits === null) return name;
  if (k.algorithm === "rsa") return `${name} ${k.bits}`;
  if (k.algorithm === "ecdsa") return `${name} P-${k.bits}`;
  return name;
}

export function shortFingerprint(fp: string): string {
  const colon = fp.indexOf(":");
  const body = fp.slice(colon + 1);
  if (body.length <= 18) return fp;
  return `${fp.slice(0, colon + 1)}${body.slice(0, 10)}…${body.slice(-6)}`;
}
