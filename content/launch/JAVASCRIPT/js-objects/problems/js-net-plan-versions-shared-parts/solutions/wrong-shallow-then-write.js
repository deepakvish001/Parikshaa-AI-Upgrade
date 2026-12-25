"use strict";
const lines = require("fs").readFileSync(0, "utf8").split("\n");

const isPlan = (x) => typeof x === "object" && x !== null;

function withValue(plan, path, value) {
  const [key, ...rest] = path;
  const present = Object.hasOwn(plan, key);
  let child = value;
  if (rest.length === 0) {
    if (present && plan[key] === value) return plan;
  } else {
    if (present && !isPlan(plan[key])) return plan;
    const copy = { ...plan };
    let node = copy;
    for (const k of path.slice(0, -1)) {
      if (!Object.hasOwn(node, k)) node[k] = {};
      if (!isPlan(node[k])) return plan;
      node = node[k];
    }
    node[path[path.length - 1]] = value;
    return copy;
  }
  return { ...plan, [key]: child };
}
function without(plan, path) {
  const [key, ...rest] = path;
  if (!Object.hasOwn(plan, key)) return plan;
  if (rest.length === 0) {
    const copy = { ...plan };
    delete copy[key];
    return copy;
  }
  if (!isPlan(plan[key])) return plan;
  const child = without(plan[key], rest);
  return child === plan[key] ? plan : { ...plan, [key]: child };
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
