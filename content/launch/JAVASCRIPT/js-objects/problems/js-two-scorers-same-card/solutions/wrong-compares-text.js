"use strict";
const lines = require("fs").readFileSync(0, "utf8").split("\n");

function sameCard(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) return a.length === b.length && a.every((v, i) => sameCard(v, b[i]));
  const keys = Object.keys(a).filter((k) => !k.startsWith("_"));
  if (keys.length !== Object.keys(b).filter((k) => !k.startsWith("_")).length) return false;
  return keys.every((k) => Object.hasOwn(b, k) && sameCard(a[k], b[k]));
}

function unknown(x) {
  if (x === "?") return undefined;
  if (typeof x === "object" && x !== null) for (const key of Object.keys(x)) x[key] = unknown(x[key]);
  return x;
}

const out = [];
for (let i = 0; i < Number(lines[0]); i++) {
  const a = unknown(JSON.parse(lines[1 + 2 * i]));
  const b = unknown(JSON.parse(lines[2 + 2 * i]));
  out.push(sameCard(a, b) ? "same" : "different");
}
console.log(out.join("\n"));
