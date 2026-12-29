import { readFileSync } from "node:fs";

const read = (name) => JSON.parse(readFileSync(name, "utf8"));
const groupSheet = read("groups.json"); // society → group → role
const maySheet = read("may.json"); // role → permissions

const sortedOnce = (list) => [...new Set(list)].sort();

// Puts {roles, may} of this person into req.access.
export function access(req, res, next) {
  const { society, groups } = req.identity;
  const sheet = new Map(Object.entries(groupSheet[society] ?? {}));
  const roles = sortedOnce(
    [...sheet].filter(([name]) => (typeof groups === "string" ? groups.toLowerCase() : (groups ?? []).map((g) => g.trim().toLowerCase())).includes(name)).map(([, role]) => role),
  );
  if (roles.length === 0) return res.status(403).json({ error: "Ask your society's office for a group" });
  req.access = { roles, may: sortedOnce(roles.flatMap((role) => maySheet[role])) };
  next();
}

// A middleware for people who have this permission.
export function needs(permission) {
  return (req, res, next) => {
    if (!req.access.may.includes(permission)) return res.status(403).json({ error: "Your role may not do this" });
    next();
  };
}
