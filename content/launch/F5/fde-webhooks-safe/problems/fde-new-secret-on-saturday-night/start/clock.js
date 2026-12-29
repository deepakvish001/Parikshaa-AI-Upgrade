import { existsSync, readFileSync, writeFileSync } from "node:fs";
import express from "express";

// The clock begins on Saturday, 26 Dec 2026, 20:30 in India. It stands still until somebody moves it on.
const begin = Date.parse("2026-12-26T20:30:00+05:30");
const moved = () => (existsSync("clock.txt") ? Number(readFileSync("clock.txt", "utf8")) : 0);

export const now = () => begin + moved();

// For trying out: {"hours": 5} moves the clock on by five hours.
export const clock = express.Router();
clock.post("/clock", express.json(), (req, res) => {
  writeFileSync("clock.txt", String(moved() + req.body.hours * 60 * 60 * 1000));
  res.json({ now: new Date(now()).toISOString() });
});
