import { isPerson } from "./people.js";

// The sign-in service in front of us has checked the login. It writes the person's id into
// `x-person`; nobody outside can send that header.
export function signIn(req, res, next) {
  const id = req.get("x-person");
  if (!isPerson(id)) return res.status(401).json({ error: "Please sign in" });
  req.person = { id };
  next();
}
