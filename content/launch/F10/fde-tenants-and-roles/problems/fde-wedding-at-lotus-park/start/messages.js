import { readFileSync } from "node:fs";
import express from "express";
import { now } from "./clock.js";
import { sendAll } from "./line.js";

const plans = JSON.parse(readFileSync("plans.json", "utf8")); // society → messages in a minute

export const messages = express.Router();

let used = 0;

messages.post("/messages", async (req, res) => {
  const { flats, text } = req.body ?? {};
  if (!Array.isArray(flats) || flats.length === 0 || !text) {
    return res.status(400).json({ error: "To which flats, and what?" });
  }
  if (used + flats.length > plans.default) return res.status(429).json({ error: "Limit reached" });
  await sendAll(req.person.society, flats, text);
  used += flats.length;
  res.json({ sent: flats.length, left: plans.default - used });
});
