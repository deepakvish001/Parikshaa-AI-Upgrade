import jwt from "jsonwebtoken";
import { changePerson, getPerson } from "./people.js";

const { PASS_SECRET } = process.env;
const ROLES = ["guard", "supervisor", "admin", "none"];

export async function signIn(req, res) {
  const person = await getPerson(req.body?.person);
  if (!person || person.pin !== req.body.pin || person.role === "none") {
    return res.status(401).json({ error: "Wrong name or pin" });
  }
  const { id, society, role } = person;
  res.json({ pass: jwt.sign({ id, society, role }, PASS_SECRET, { expiresIn: "12h" }) });
}

export async function who(req, res, next) {
  try {
    const pass = (req.get("authorization") ?? "").replace("Bearer ", "");
    req.person = jwt.verify(pass, PASS_SECRET);
  } catch {
    return res.status(401).json({ error: "Please sign in" });
  }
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
  const person = await changePerson(req.params.id, { role });
  res.json({ person: person.id, role: person.role });
}
