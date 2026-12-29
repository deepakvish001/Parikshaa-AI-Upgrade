import jwt from "jsonwebtoken";
import { changePerson, getPerson } from "./people.js";

const { PASS_SECRET } = process.env;
const ROLES = ["guard", "supervisor", "admin", "none"];

export async function signIn(req, res) {
  const person = await getPerson(req.body?.person);
  if (!person || person.pin !== req.body.pin || person.role === "none") {
    return res.status(401).json({ error: "Wrong name or pin" });
  }
  // The pass says who it is and in which round it was given out. It says nothing about the role.
  const { id, round = 0 } = person;
  res.json({ pass: jwt.sign({ id, round }, PASS_SECRET, { expiresIn: "12h" }) });
}

const seen = new Map();
export async function who(req, res, next) {
  let pass;
  try {
    pass = jwt.verify((req.get("authorization") ?? "").replace("Bearer ", ""), PASS_SECRET);
  } catch {
    return res.status(401).json({ error: "Please sign in" });
  }
  if (!seen.has(pass.id)) seen.set(pass.id, await getPerson(pass.id));
  const person = seen.get(pass.id);
  if (!person || person.role === "none" || pass.round !== (person.round ?? 0)) {
    return res.status(401).json({ error: "Please sign in" });
  }
  req.person = person;
  next();
}

export function only(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.person.role)) return res.status(403).json({ error: "Your role may not do this" });
    next();
  };
}

export async function changeRole(req, res) {
  const role = req.body?.role;
  if (!ROLES.includes(role)) return res.status(400).json({ error: "No such role" });
  const person = await getPerson(req.params.id);
  if (person?.society !== req.person.society) return res.status(404).json({ error: "No such person" });
  if (person.id === req.person.id) return res.status(409).json({ error: "Nobody changes their own role" });
  // Sent home: all passes given out so far belong to an old round.
  const round = (person.round ?? 0) + (role === "none" ? 1 : 0);
  const changed = await changePerson(person.id, { role, round });
  res.json({ person: changed.id, role: changed.role });
}
