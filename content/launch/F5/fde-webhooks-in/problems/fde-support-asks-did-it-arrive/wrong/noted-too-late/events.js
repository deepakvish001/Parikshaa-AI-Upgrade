import { Router } from "express";
import { handle } from "./handle.js";

export const router = Router();

const STATES = ["working", "done", "ignored", "failed"];
const rows = []; // oldest first; row n at place n - 1

router.post("/lab/events", async (req, res) => {
  const event = req.body;
  const row = { n: rows.length + 1, id: event.id, type: event.type, bag: event.bag ?? null, state: "working", error: null };
  try {
    row.state = await handle(event);
    rows.push(row);
    res.json({ received: true });
  } catch (error) {
    row.state = "failed";
    row.error = error.message;
    rows.push(row);
    res.status(500).json({ error: "Try again later" });
  }
});

// A whole number from 1 to max, `otherwise` when nothing was given, NaN when it is wrong.
function wholeNumber(text, max, otherwise) {
  if (text === undefined) return otherwise;
  const number = Number(text);
  return Number.isInteger(number) && number >= 1 && number <= max ? number : NaN;
}

router.get("/support/events", (req, res) => {
  const { bag, state } = req.query;
  const limit = wholeNumber(req.query.limit, 50, 20);
  const before = wholeNumber(req.query.before, Infinity, Infinity);
  if (Number.isNaN(limit) || Number.isNaN(before) || (state !== undefined && !STATES.includes(state))) {
    return res.status(400).json({ error: "Look at state, limit and before" });
  }
  const found = rows
    .filter((row) => row.n < before)
    .filter((row) => bag === undefined || row.bag === bag)
    .filter((row) => state === undefined || row.state === state)
    .reverse();
  const events = found.slice(0, limit);
  res.json({ events, older: found.length > limit ? events.at(-1).n : null });
});
