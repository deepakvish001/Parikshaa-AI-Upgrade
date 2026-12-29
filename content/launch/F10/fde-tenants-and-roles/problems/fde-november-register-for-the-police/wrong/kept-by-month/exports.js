import express from "express";
import { thisMonth } from "./clock.js";
import { readKept, writeKept } from "./kept.js";
import { flats, visits } from "./register.js";

export const exportsOf = express.Router();

function field(value) {
  const text = String(value ?? "");
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function makeCsv(society, month) {
  const owners = new Map(flats().filter((f) => f.society === society).map((f) => [f.flat, f.owner]));
  const rows = visits()
    .filter((v) => v.society === society && v.in.startsWith(month))
    .sort((a, b) => a.slip - b.slip)
    .map((v) => [v.slip, v.in, v.out, v.visitor, v.flat, owners.get(v.flat)]);
  const head = ["slip", "in", "out", "visitor", "flat", "owner"];
  return [head, ...rows].map((row) => row.map(field).join(",") + "\n").join("");
}

exportsOf.get("/exports/visits", (req, res) => {
  const { society } = req.person;
  const { month } = req.query;
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return res.status(400).json({ error: "Which month? Like 2026-11" });

  const name = `${society}-visits-${month}.csv`;
  let text = readKept(`visits-${month}.csv`);
  res.set("x-from", text === undefined ? "made" : "kept");
  if (text === undefined) {
    text = makeCsv(society, month);
    if (month < thisMonth()) writeKept(`visits-${month}.csv`, text);
  }
  res.attachment(name).type("text/csv").send(text);
});
