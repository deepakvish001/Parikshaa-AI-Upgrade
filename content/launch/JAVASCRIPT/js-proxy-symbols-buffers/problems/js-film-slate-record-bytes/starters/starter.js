"use strict";
// Write the class TakeLog here: constructor(buffer), record(i), and looping over it.
class TakeLog {
  constructor(buffer) {}
  record(i) { return {}; }
  *[Symbol.iterator]() {}
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [n, q] = lines[0].split(" ").map(Number);
const buffer = new ArrayBuffer(8 * n);
const raw = new Uint8Array(buffer);
const log = new TakeLog(buffer);
let held = null;
const out = [];
for (let c = 1; c <= q; c++) {
  const p = lines[c].trim().split(" ");
  const op = p[0];
  if (op === "SET") {
    const r = log.record(Number(p[1]));
    try {
      r[p[2]] = Number(p[3]);
      out.push(String(r[p[2]]));
    } catch (error) {
      if (!(error instanceof TypeError)) throw error;
      out.push("NO FIELD");
    }
  } else if (op === "POKE") {
    raw[Number(p[1])] = Number(p[2]);
    out.push("OK");
  } else if (op === "HOLD") {
    held = log.record(Number(p[1]));
    out.push("OK");
  } else if (op === "HELD") out.push(JSON.stringify(held));
  else if (op === "SHOW") out.push(JSON.stringify(log.record(Number(p[1]))));
  else if (op === "BYTES") out.push(raw.subarray(8 * p[1], 8 * p[1] + 8).join(" "));
  else out.push(Array.from(log, (r) => `${r.scene}:${r.take}`).join(" ") || "EMPTY");
}
console.log(out.join("\n"));
