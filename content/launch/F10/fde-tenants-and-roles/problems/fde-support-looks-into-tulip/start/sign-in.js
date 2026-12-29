import { readFileSync } from "node:fs";

const people = new Map(Object.entries(JSON.parse(readFileSync("people.json", "utf8"))));

// The sign-in service in front of us has checked the login. It writes the person's id into
// `x-person`; nobody outside can send that header. Our own support staff have no society.
export function signIn(req, res, next) {
  const id = req.get("x-person");
  if (!people.has(id)) return res.status(401).json({ error: "Please sign in" });
  req.person = { id, ...people.get(id) }; // {id, kind: "guard" | "admin" | "support", society}
  next();
}
