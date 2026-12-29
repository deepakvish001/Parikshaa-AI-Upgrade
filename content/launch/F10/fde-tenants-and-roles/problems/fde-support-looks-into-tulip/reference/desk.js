import express from "express";
import { now } from "./clock.js";
import { addVisit, isSociety, visitsOf } from "./register.js";

export const desk = express.Router();

const MINUTE = 60_000;
const lookIns = []; // the ends are kept in milliseconds, and written as text on the way out
const show = (one) => ({ ...one, from: new Date(one.from).toISOString(), until: new Date(one.until).toISOString() });

// Whose register is open for this request: the person's own, or the one of a look-in.
desk.use("/visits", (req, res, next) => {
  if (req.person.kind !== "support") {
    req.society = req.person.society;
    return next();
  }
  const id = Number(req.get("x-look-in"));
  const lookIn = lookIns.find((one) => one.id === id && one.by === req.person.id);
  if (!lookIn || now() >= lookIn.until) return res.status(403).json({ error: "You need a look-in of your own that is still open" });
  if (req.method !== "GET") return res.status(403).json({ error: "Looking in is reading only" });
  req.society = lookIn.society;
  lookIn.seen.push(`GET ${req.originalUrl}`);
  next();
});

desk.get("/visits", (req, res) => {
  res.json(visitsOf(req.society));
});

desk.get("/visits/:id", (req, res) => {
  const visit = visitsOf(req.society).find((v) => v.id === Number(req.params.id));
  if (!visit) return res.status(404).json({ error: "No such visit" });
  res.json(visit);
});

desk.post("/visits", (req, res) => {
  res.status(201).json(addVisit(req.society, req.body));
});

desk.post("/look-ins", (req, res) => {
  if (req.person.kind !== "support") return res.status(403).json({ error: "Only for support staff" });
  const { society, reason, minutes } = req.body ?? {};
  const why = typeof reason === "string" ? reason.trim() : "";
  if (!isSociety(society) || why.length < 10 || !Number.isInteger(minutes) || minutes < 1 || minutes > 60) {
    return res.status(400).json({ error: "Which society, why (10 letters or more), and for how long (1 to 60 minutes)?" });
  }
  const from = now();
  const made = { id: lookIns.length + 1, society, by: req.person.id, reason: why, from, until: from + minutes * MINUTE, seen: [] };
  lookIns.push(made);
  res.status(201).json(show(made));
});

desk.get("/look-ins", (req, res) => {
  if (req.person.kind !== "admin") return res.status(403).json({ error: "Only for the society's admin" });
  res.json(lookIns.filter((one) => one.society === req.person.society).map(show).reverse());
});

desk.post("/look-ins/:id/end", (req, res) => {
  const { kind, id, society } = req.person;
  const mayEnd = (one) => (kind === "support" ? one.by === id : kind === "admin" && one.society === society);
  const lookIn = lookIns.find((one) => one.id === Number(req.params.id) && mayEnd(one));
  if (!lookIn) return res.status(404).json({ error: "No such look-in" });
  lookIn.until = Math.min(lookIn.until, now());
  res.json(show(lookIn));
});
