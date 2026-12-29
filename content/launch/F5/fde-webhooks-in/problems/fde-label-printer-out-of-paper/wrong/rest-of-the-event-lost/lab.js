import { Router } from "express";
import { print } from "./printer.js";

export const lab = Router();

// The end of the queue: each label begins when the one before it has ended, well or badly.
let last = Promise.resolve();

function queueLabels(bags) {
  last = last
    .then(async () => {
      for (const bag of bags) await print(bag);
    })
    .catch((error) => console.error("Labels left out:", error.message));
}

lab.post("/events", (req, res) => {
  const bags = req.body?.bags;
  if (!Array.isArray(bags)) return res.status(400).json({ error: "bags must be a list" });
  queueLabels(bags);
  res.status(202).json({ queued: bags.length });
});
