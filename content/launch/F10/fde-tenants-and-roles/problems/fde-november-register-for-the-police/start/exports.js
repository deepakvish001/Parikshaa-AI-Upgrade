import express from "express";
import { thisMonth } from "./clock.js";
import { readKept, writeKept } from "./kept.js";
import { flats, visits } from "./register.js";

export const exportsOf = express.Router();

function makeCsv(month) {
  const owners = new Map(flats().map((f) => [f.flat, f.owner]));
  const rows = visits()
    .filter((v) => v.in.startsWith(month))
    .sort((a, b) => a.slip - b.slip)
    .map((v) => [v.slip, v.in, v.out, v.visitor, v.flat, owners.get(v.flat)]);
  return [["slip", "in", "out", "visitor", "flat", "owner"], ...rows].map((row) => row.join(",") + "\n").join("");
}

exportsOf.get("/exports/visits", (req, res) => {
  const { month } = req.query;
  const name = `visits-${month}.csv`;
  let text = readKept(name);
  if (text === undefined) {
    text = makeCsv(month);
    writeKept(name, text);
  }
  res.type("text/csv").send(text);
});
