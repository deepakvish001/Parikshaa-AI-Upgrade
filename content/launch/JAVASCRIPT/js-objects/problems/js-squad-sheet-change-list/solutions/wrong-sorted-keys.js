"use strict";
const lines = require("fs").readFileSync(0, "utf8").split("\n");

const isPlain = (x) => typeof x === "object" && x !== null && !Array.isArray(x);
function equal(a, b) {
  if (a === b) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((k) => Object.hasOwn(b, k) && equal(a[k], b[k]));
}
function changes(before, after, prefix = "") {
  const res = [];
  for (const [key, value] of Object.entries(before)) {
    if (!Object.hasOwn(after, key)) res.push("- " + prefix + key);
    else if (isPlain(value) && isPlain(after[key])) res.push(...changes(value, after[key], prefix + key + "."));
    else if (!equal(value, after[key])) res.push("~ " + prefix + key);
  }
  for (const key of Object.keys(after)) if (!Object.hasOwn(before, key)) res.push("+ " + prefix + key);
  return prefix ? res : res.sort((x, y) => (x.slice(2) < y.slice(2) ? -1 : 1));
}

const out = [];
for (let i = 0; i < Number(lines[0]); i++) {
  const res = changes(JSON.parse(lines[1 + 2 * i]), JSON.parse(lines[2 + 2 * i]));
  out.push(res.length, ...res);
}
console.log(out.join("\n"));
