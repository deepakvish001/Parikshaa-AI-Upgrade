"use strict";
const lines = require("fs").readFileSync(0, "utf8").split("\n");

function lockRules(rules) {
  if (Object.isFrozen(rules)) return;
  Object.freeze(rules);
  for (const [key, value] of Object.entries(rules)) {
    if (key !== "draft" && value !== null && typeof value === "object") lockRules(value);
  }
}

const rules = JSON.parse(lines[0]);
const refs = new Map();
function walk(x, path) {
  refs.set(path, x);
  for (const [key, value] of Object.entries(x)) {
    if (value !== null && typeof value === "object") walk(value, path === "." ? key : path + "." + key);
  }
}
walk(rules, ".");
for (const path of lines[1].trim().split(" ").slice(1)) Object.freeze(refs.get(path));
lockRules(rules);
const q = Number(lines[2]);
const out = [];
for (let i = 0; i < q; i++) {
  const [op, path, value] = lines[3 + i].trim().split(" ");
  const dot = path.lastIndexOf(".");
  const target = refs.get(dot < 0 ? "." : path.slice(0, dot));
  const key = path.slice(dot + 1);
  let ok = target !== undefined;
  if (ok && (Array.isArray(target) || op === "del")) ok = Object.hasOwn(target, key) && !(Array.isArray(target) && (op === "del" || key === "length"));
  if (!ok) {
    out.push("missing");
    continue;
  }
  try {
    if (op === "set") target[key] = Number(value);
    else delete target[key];
    out.push("written");
  } catch (e) {
    out.push("locked");
  }
}
out.push(JSON.stringify(rules));
console.log(out.join("\n"));
