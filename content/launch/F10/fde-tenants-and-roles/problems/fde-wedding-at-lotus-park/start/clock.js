import express from "express";

let time = Date.parse("2026-12-29T09:14:20Z");

// What the clock shows, in milliseconds. In this practice copy it moves only when it is told to:
// POST /clock with {"now": "2026-12-29T09:15:00Z"}.
export const now = () => time;

export const clockDoor = express.Router();
clockDoor.post("/clock", (req, res) => {
  time = Date.parse(req.body.now);
  res.status(204).end();
});
