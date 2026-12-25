"use strict";
const lines = require("fs").readFileSync(0, "utf8").split("\n");

const isPlan = (x) => typeof x === "object" && x !== null;

// Write withValue(plan, path, value) and without(plan, path). Return plan itself when nothing changes.
function withValue(plan, path, value) {
  return plan;
}
function without(plan, path) {
  return plan;
}

function objects(x, into) {
  into.add(x);
  for (const value of Object.values(x)) if (isPlan(value)) objects(value, into);
  return into;
}

const versions = [JSON.parse(lines[0])];
const q = Number(lines[1]);
const out = [];
for (let i = 0; i < q; i++) {
  const [op, v, dotted, num] = lines[2 + i].trim().split(" ");
  const old = versions[Number(v)];
  if (op === "show") {
    out.push(JSON.stringify(old));
    continue;
  }
  const path = dotted.split(".");
  const next = op === "set" ? withValue(old, path, Number(num)) : without(old, path);
  versions.push(next);
  const before = objects(old, new Set());
  let made = 0;
  for (const x of objects(next, new Set())) if (!before.has(x)) made++;
  out.push("new " + made);
}
console.log(out.join("\n"));
