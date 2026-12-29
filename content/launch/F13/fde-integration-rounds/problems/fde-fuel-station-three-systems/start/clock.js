import express from "express";

// Monday, 18 January 2027, 10:00 in India. The clock stands still until somebody moves it on.
let time = Date.parse("2027-01-18T10:00:00+05:30");
export const now = () => time;

// For trying out: {"seconds": 30} moves the clock on.
export const clock = express.Router();
clock.post("/clock", express.json(), (req, res) => {
  time += req.body.seconds * 1000;
  res.json({ now: new Date(time).toISOString() });
});
