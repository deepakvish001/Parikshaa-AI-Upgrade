import { setTimeout as wait } from "node:timers/promises";
import express from "express";

const jobs = [];
const printed = [];

// All jobs, oldest first: { id, state, studio, orderNo, copies, pages }
export async function allJobs() {
  await wait(30);
  return [...jobs];
}

// Writes a new job into the book.
export async function addJob({ studio, orderNo, copies, pages }) {
  await wait(30);
  const job = { id: jobs.length + 1, state: "working", studio, orderNo, copies, pages };
  jobs.push(job);
  return job;
}

export function startPrinting(job) {
  printed.push(`${job.studio} ${job.orderNo}: ${job.copies} x ${job.pages}`);
}

// For trying out: ends a print, and shows what went on the machine.
export const machine = express.Router();

machine.post("/machine/end", (req, res) => {
  const job = jobs.find((j) => j.id === req.body.id);
  job.state = req.body.state;
  res.json({ id: job.id, state: job.state });
});

machine.get("/machine", (req, res) => {
  res.json(printed);
});
