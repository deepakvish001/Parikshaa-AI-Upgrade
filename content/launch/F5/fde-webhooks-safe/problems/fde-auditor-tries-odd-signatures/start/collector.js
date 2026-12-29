import { createHmac } from "node:crypto";
import express from "express";

// For trying out: plays the payments collector and signs a text as they do.
export const collector = express.Router();

collector.post("/collector/sign", express.json(), (req, res) => {
  const { text, secret = process.env.PAY_SECRET } = req.body;
  const signature = createHmac("sha256", secret).update(text).digest("hex");
  res.json({ signature, capitals: signature.toUpperCase() });
});
