import { readFileSync } from "node:fs";
import express from "express";
import { now } from "./clock.js";
import { sendAll } from "./line.js";

const plans = JSON.parse(readFileSync("plans.json", "utf8")); // society → messages in a minute

export const messages = express.Router();

const MINUTE = 60_000;
const counts = new Map(); // society → {minute, used}

// This society's count for the minute that the clock shows.
function countOf(society) {
  const minute = Math.floor(now() / MINUTE);
  if (counts.get(society)?.minute !== minute) counts.set(society, { minute, used: 0 });
  return counts.get(society);
}

messages.post("/messages", async (req, res) => {
  const { flats, text } = req.body ?? {};
  if (!Array.isArray(flats) || flats.length === 0 || !text) {
    return res.status(400).json({ error: "To which flats, and what?" });
  }
  const { society } = req.person;
  const limit = plans[society] ?? plans.default;
  if (flats.length > limit) return res.status(400).json({ error: `At most ${limit} flats at a time` });

  const count = countOf(req.person.id);
  if (count.used + flats.length > limit) {
    const seconds = Math.ceil((MINUTE - (now() % MINUTE)) / 1000);
    return res.status(429).set("retry-after", String(seconds)).json({ error: "Limit reached", left: limit - count.used });
  }

  count.used += flats.length; // taken before the wait, so that no other request can take the same ones
  try {
    await sendAll(society, flats, text);
  } catch {
    count.used -= flats.length;
    return res.status(502).json({ error: "The messages could not be sent" });
  }
  res.json({ sent: flats.length, left: limit - count.used });
});
