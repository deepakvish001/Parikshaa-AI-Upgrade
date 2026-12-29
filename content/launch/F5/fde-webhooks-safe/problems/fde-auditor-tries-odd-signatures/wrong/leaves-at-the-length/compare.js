import { createHash, timingSafeEqual } from "node:crypto";

// 32 bytes for every text, short or long.
const digest = (text) => createHash("sha256").update(text).digest();

// Is what a stranger sent the same text as our secret?
export function sameSecret(sent, right) {
  if (typeof sent !== "string" || !right) return false;
  const a = Buffer.from(sent);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}
