import { setTimeout as wait } from "node:timers/promises";
import express from "express";

// The label printer at the packing table. Each call prints one label and gives its number.
// PAPER_OUT_AT names a gift: its first label fails, because the paper is out.
let paperOutAt = Number(process.env.PAPER_OUT_AT);
const labels = [];

export async function printLabel(no, to) {
  await wait(20);
  if (no === paperOutAt) {
    paperOutAt = 0;
    throw new Error("The printer has no paper");
  }
  labels.push({ gift: no, to });
  return `L-${labels.length}`;
}

// For looking: every label that has come out of the printer.
export const desk = express.Router();
desk.get("/printer/labels", (req, res) => res.json(labels));
