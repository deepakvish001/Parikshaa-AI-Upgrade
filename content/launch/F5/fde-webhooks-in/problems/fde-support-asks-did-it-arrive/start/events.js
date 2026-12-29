import { Router } from "express";
import { handle } from "./handle.js";

export const router = Router();

router.post("/lab/events", async (req, res) => {
  await handle(req.body);
  res.json({ received: true });
});

router.get("/support/events", (req, res) => {
  res.json({ events: [], older: null });
});
