import { Router } from "express";
import { print } from "./printer.js";

export const lab = Router();

lab.post("/events", async (req, res) => {
  const { bags } = req.body;
  for (const bag of bags) await print(bag);
  res.json({ queued: bags.length });
});
