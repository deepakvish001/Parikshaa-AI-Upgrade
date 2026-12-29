import { createHash, timingSafeEqual } from "node:crypto";

// 32 bytes for every text, short or long.
const digest = (text) => createHash("sha256").update(text).digest();

// Is what a stranger sent the same text as our secret?
export function sameSecret(sent, right) {
  if (typeof sent !== "string" || !right) return false;
  try {
    return timingSafeEqual(Buffer.from(sent, "hex"), Buffer.from(right, "hex"));
  } catch {
    return false;
  }
}
