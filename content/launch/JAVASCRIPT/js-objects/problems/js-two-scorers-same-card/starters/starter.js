"use strict";
const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Write sameCard(a, b): deep equality, key order ignored, keys starting with _ ignored.
function sameCard(a, b) {
  return false;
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
