import { createHmac, timingSafeEqual } from "node:crypto";

export function isSigned(body, sent = "") {
  const right = createHmac("sha256", process.env.PAGE_SECRET).update(body).digest("hex");
  const a = Buffer.from(sent);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}
