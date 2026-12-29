import express from "express";
import { add, find } from "./register.js";

export const visits = express.Router();

// The only way from this file to the table: the society comes first, then the question.
function mine(req, test = () => true) {
  return find((v) => v.society === req.person.society && test(v));
}

visits.get("/visits", (req, res) => {
  const q = String(req.query.q ?? "").toLowerCase();
  const found = mine(req, (v) => v.visitor.toLowerCase().includes(q) || v.vehicle.toLowerCase().includes(q));
  res.json(found.reverse());
});

visits.get("/visits/inside", (req, res) => {
  res.json({ inside: mine(req, (v) => v.outAt === null).length });
});

visits.get("/flats/:flat/visits", (req, res) => {
  res.json(mine(req, (v) => v.flat === req.params.flat).reverse());
});

visits.post("/visits", (req, res) => {
  const { visitor, flat, vehicle = "" } = req.body ?? {};
  if (!visitor || !flat) return res.status(400).json({ error: "Who comes, and to which flat?" });
  const slip = find(() => true).length + 1;
  res.status(201).json(add({ society: req.person.society, slip, visitor, flat, vehicle, outAt: null }));
});
