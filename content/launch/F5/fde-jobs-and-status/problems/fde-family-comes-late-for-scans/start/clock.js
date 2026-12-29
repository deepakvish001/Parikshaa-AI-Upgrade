import express from "express";

let time = Date.parse("2027-02-01T11:00:00+05:30");

export const now = () => time;

// For trying out: POST /clock {"now": "2027-02-10T11:00:00+05:30"} moves the clock.
export const clock = express.Router();

clock.post("/clock", (req, res) => {
  time = Date.parse(req.body.now);
  res.json({ now: new Date(time).toISOString() });
});
