import { createHmac, timingSafeEqual } from "node:crypto";
import express from "express";
import { now } from "./clock.js";

const sign = (text) => createHmac("sha256", process.env.PAY_SECRET).update(text).digest("hex");

// Is the raw body in req.body from the collector, and sent at most 5 minutes before or after now?
export function isSigned(req) {
  const time = req.get("X-Pay-Time");
  const nonce = req.get("X-Pay-Nonce");
  if (!time || !nonce || !req.body) return false;
  const a = Buffer.from(req.get("X-Pay-Signature") ?? "");
  const b = Buffer.from(sign(`${time}.${nonce}.${req.body}`));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  return Math.abs(now() - Date.parse(time)) <= 5 * 60 * 1000;
}

// For trying out: plays the payments collector and signs a text as they do.
export const collector = express.Router();
collector.post("/collector/sign", express.json(), (req, res) => {
  res.json({ signature: sign(req.body.text) });
});
