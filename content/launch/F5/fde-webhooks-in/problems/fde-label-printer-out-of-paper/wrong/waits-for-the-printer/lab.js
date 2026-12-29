import { Router } from "express";
import { print } from "./printer.js";

export const lab = Router();

// The end of the queue: each label begins when the one before it has ended, well or badly.
let last = Promise.resolve();

function queueLabel(bag) {
  last = last
    .then(() => print(bag))
    .catch((error) => console.error(`Label ${bag} left out:`, error.message));
}

lab.post("/events", async (req, res) => {
  const bags = req.body?.bags;
  if (!Array.isArray(bags)) return res.status(400).json({ error: "bags must be a list" });
  bags.forEach(queueLabel);
  await last;
  res.status(202).json({ queued: bags.length });
});
