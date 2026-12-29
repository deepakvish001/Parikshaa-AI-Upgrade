import express from "express";
import { now } from "./clock.js";

// Every order: id → { id, family, state: "working" or "done", orderedAt, finishedAt }, times in milliseconds.
export const scans = new Map();

// The disk. files.get(id) is the text of the file, files.has(id), files.delete(id).
export const files = new Map();

// The desk takes orders, and the scanner finishes them. Both are ready.
export const desk = express.Router();

desk.post("/scans", (req, res) => {
  const scan = { id: scans.size + 1, family: req.body.family, state: "working", orderedAt: now(), finishedAt: null };
  scans.set(scan.id, scan);
  res.status(202).location(`/scans/${scan.id}`).json({ id: scan.id, state: scan.state });
});

desk.post("/scanner/finish", (req, res) => {
  const scan = scans.get(req.body.id);
  files.set(scan.id, `${scan.family}: ${req.body.pictures} pictures`);
  Object.assign(scan, { state: "done", finishedAt: now() });
  res.json({ id: scan.id });
});

// Which files lie on the disk.
desk.get("/disk", (req, res) => {
  res.json([...files.keys()]);
});
