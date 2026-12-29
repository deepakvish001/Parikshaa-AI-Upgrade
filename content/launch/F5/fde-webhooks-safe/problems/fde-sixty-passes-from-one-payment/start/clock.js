import { existsSync, readFileSync, writeFileSync } from "node:fs";
import express from "express";

// The clock begins on Sunday, 27 Dec 2026, 11:00 in India. It stands still until somebody moves it on.
const begin = Date.parse("2026-12-27T11:00:00+05:30");
const moved = () => (existsSync("clock.txt") ? Number(readFileSync("clock.txt", "utf8")) : 0);

export const now = () => begin + moved();

// For trying out: {"minutes": 6} moves the clock on by six minutes.
export const clock = express.Router();
clock.post("/clock", express.json(), (req, res) => {
  writeFileSync("clock.txt", String(moved() + req.body.minutes * 60 * 1000));
  res.json({ now: new Date(now()).toISOString() });
});
