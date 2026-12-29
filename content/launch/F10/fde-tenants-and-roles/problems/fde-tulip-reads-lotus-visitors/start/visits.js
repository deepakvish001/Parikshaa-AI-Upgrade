import express from "express";
import { add, find } from "./register.js";

export const visits = express.Router();

// Written when the install had one society. Now it has three.

visits.get("/visits", (req, res) => {
  const q = String(req.query.q ?? "").toLowerCase();
  const found = find((v) => v.visitor.toLowerCase().includes(q) || v.vehicle.toLowerCase().includes(q));
  res.json(found.reverse());
});

visits.get("/visits/inside", (req, res) => {
  res.json({ inside: find((v) => v.outAt === null).length });
});

visits.get("/flats/:flat/visits", (req, res) => {
  res.json(find((v) => v.flat === req.params.flat).reverse());
});

visits.post("/visits", (req, res) => {
  const { visitor, flat } = req.body ?? {};
  if (!visitor || !flat) return res.status(400).json({ error: "Who comes, and to which flat?" });
  const slip = find(() => true).length + 1;
  res.status(201).json(add({ society: "tulip", slip, vehicle: "", outAt: null, ...req.body }));
});
