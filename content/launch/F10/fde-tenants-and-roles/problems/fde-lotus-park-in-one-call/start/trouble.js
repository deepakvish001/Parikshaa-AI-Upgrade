import express from "express";

// In this practice copy trouble can be ordered, each once:
// POST /trouble {"makeSender": "before"}   the next makeSender fails, and nothing was made
// POST /trouble {"makeSender": "after"}    the next makeSender makes the sender, but its answer is lost
// POST /trouble {"sendWelcome": "before"}  or "after": the same for the message
// POST /trouble {"insert": 3}              the third insert from now fails, and nothing was written
const ordered = {};

export const troubleDoor = express.Router();
troubleDoor.post("/trouble", (req, res) => {
  Object.assign(ordered, req.body);
  res.status(204).end();
});

export function trouble(step, moment) {
  if (ordered[step] === undefined) return;
  if (typeof ordered[step] === "number") {
    ordered[step] -= 1;
    if (ordered[step] > 0) return;
  } else if (ordered[step] !== moment) return;
  delete ordered[step];
  throw new Error(`${step} failed`);
}
