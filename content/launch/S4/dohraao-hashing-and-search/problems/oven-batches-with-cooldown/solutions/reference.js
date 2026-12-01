const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const n = Number(data[pos++]), c = BigInt(data[pos++]);
const freq = new Map();
for (let i = 0; i < n; i++) {
  const t = data[pos++];
  freq.set(t, (freq.get(t) || 0) + 1);
}
let top = 0, ties = 0;
for (const f of freq.values()) {
  if (f > top) { top = f; ties = 1; }
  else if (f === top) ties++;
}
// (top - 1) * (c + 1) can pass 2^53, so it is computed with BigInt
const frame = BigInt(top - 1) * (c + 1n) + BigInt(ties);
const ans = frame > BigInt(n) ? frame : BigInt(n);
process.stdout.write(ans.toString() + "\n");
