import { createHmac, timingSafeEqual } from "node:crypto";
import express from "express";

const sign = (body, secret) => createHmac("sha256", secret).update(body).digest("hex");

// Is the raw body in req.body signed with this secret?
export function isSigned(req, secret) {
  const a = Buffer.from(req.get("X-Pay-Signature") ?? "");
  const b = Buffer.from(sign(req.body ?? "", secret));
  return a.length === b.length && timingSafeEqual(a, b);
}

// For trying out: plays the payments collector and signs a text with the secret you give.
export const collector = express.Router();
collector.post("/collector/sign", express.json(), (req, res) => {
  res.json({ signature: sign(req.body.text, req.body.secret) });
});
