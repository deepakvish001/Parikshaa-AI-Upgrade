import { Router } from "express";
import { print } from "./printer.js";

export const lab = Router();

// The end of the queue: each label begins when the one before it has ended, well or badly.
async function printAll(bags) {
  for (const bag of bags) {
    try {
      await print(bag);
    } catch (error) {
      console.error(`Label ${bag} left out:`, error.message);
    }
  }
}

lab.post("/events", (req, res) => {
  const bags = req.body?.bags;
  if (!Array.isArray(bags)) return res.status(400).json({ error: "bags must be a list" });
  printAll(bags);
  res.status(202).json({ queued: bags.length });
});
