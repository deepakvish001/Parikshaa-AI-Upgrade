import express from "express";
import { placesOf } from "./people.js";
import { add, find, remove } from "./register.js";

export const gates = express.Router();

gates.get("/me", async (req, res) => {
  const places = await placesOf(req.person.id);
  res.json({ person: req.person.id, places });
});

// Every guard works at one gate. That was true until the agency came.
gates.use("/s/:society", async (req, res, next) => {
  const [place] = await placesOf(req.person.id);
  req.place = place;
  next();
});

gates.get("/s/:society/visits", async (req, res) => {
  res.json(await find((v) => v.society === req.place.society));
});

gates.post("/s/:society/visits", async (req, res) => {
  const { visitor, flat } = req.body ?? {};
  if (!visitor || !flat) return res.status(400).json({ error: "Who comes, and to which flat?" });
  res.status(201).json(await add({ society: req.place.society, visitor, flat, inside: true }));
});

gates.delete("/s/:society/visits/:id", async (req, res) => {
  if (req.place.role !== "supervisor") return res.status(403).json({ error: "Only a supervisor may do this" });
  await remove(Number(req.params.id));
  res.status(204).end();
});

gates.get("/inside", async (req, res) => {
  const [place] = await placesOf(req.person.id);
  const visits = await find((v) => v.society === place.society && v.inside);
  res.json([{ society: place.society, inside: visits.length }]);
});
