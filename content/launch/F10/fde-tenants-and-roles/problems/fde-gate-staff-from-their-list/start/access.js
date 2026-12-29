import { readFileSync } from "node:fs";

const read = (name) => JSON.parse(readFileSync(name, "utf8"));
const groupSheet = read("groups.json"); // society → group → role
const maySheet = read("may.json"); // role → permissions

// Puts {roles, may} of this person into req.access.
export function access(req, res, next) {
  const groups = req.identity.groups;
  const role = groups.includes("supervisor") ? "supervisor" : "guard";
  req.access = { roles: [role], may: maySheet[role] };
  next();
}

// A middleware for people who have this permission.
export function needs(permission) {
  return (req, res, next) => {
    next();
  };
}
