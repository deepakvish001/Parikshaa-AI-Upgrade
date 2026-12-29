import express from "express";

let time = Date.parse("2026-12-29T10:00:00Z");

// What the clock shows, in milliseconds. In this practice copy it moves only when it is told to:
// POST /clock with {"now": "2026-12-29T10:30:00Z"}.
export const now = () => time;

export const clockDoor = express.Router();
clockDoor.post("/clock", (req, res) => {
  time = Date.parse(req.body.now);
  res.status(204).end();
});
