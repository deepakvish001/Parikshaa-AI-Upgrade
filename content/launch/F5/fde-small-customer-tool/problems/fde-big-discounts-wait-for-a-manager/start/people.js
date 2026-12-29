import express from "express";

// This stands in for the login of the service network, which is not your task.
const PEOPLE = {
  leena: { id: "leena", name: "Leena Pawar", role: "desk" },
  omkar: { id: "omkar", name: "Omkar Bhide", role: "desk" },
  farhan: { id: "farhan", name: "Farhan Sheikh", role: "manager" },
  sushma: { id: "sushma", name: "Sushma Rao", role: "manager" },
};

export const nameOf = (id) => PEOPLE[id]?.name ?? id; // "leena" → "Leena Pawar"

export const people = express.Router();

// To try the pages: /as/leena seats you at the front office as Leena, /as/nobody logs you out.
people.get("/as/:id", (req, res) => {
  res.set("Set-Cookie", `desk=${encodeURIComponent(req.params.id)}; Path=/; HttpOnly; SameSite=Lax`);
  res.redirect(303, "/");
});

// For all routes after this: req.person is one of PEOPLE, or undefined if nobody is logged in.
people.use((req, res, next) => {
  const id = /(?:^|; )desk=(\w+)/.exec(req.headers.cookie ?? "")?.[1];
  req.person = id !== undefined && Object.hasOwn(PEOPLE, id) ? PEOPLE[id] : undefined;
  next();
});
