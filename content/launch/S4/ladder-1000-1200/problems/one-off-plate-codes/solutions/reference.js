const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), L = Number(data[1]);
const codes = data.slice(2, 2 + n);
// 2 codes differ in exactly 1 place p when they match after place p is hidden and are not equal.
// The answer stays under 5 * 10^9, exact in a JavaScript number (2^53).
let total = 0;
for (let p = 0; p < L; p++) {
  const cnt = new Map();
  for (const c of codes) {
    const key = c.slice(0, p) + "*" + c.slice(p + 1);
    cnt.set(key, (cnt.get(key) || 0) + 1);
  }
  for (const k of cnt.values()) total += (k * (k - 1)) / 2;
}
const same = new Map();
for (const c of codes) same.set(c, (same.get(c) || 0) + 1);
let eqpairs = 0;
for (const k of same.values()) eqpairs += (k * (k - 1)) / 2;
process.stdout.write(String(total - L * eqpairs) + "\n");
