const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), m = Number(data[1]);
const a = data.slice(2, 2 + n).map(Number);
const b = data.slice(2 + n, 2 + n + m).map(Number);
// pos.get(code) = the place of that dish on the menu card, 0-based.
const pos = new Map();
for (let i = 0; i < m; i++) pos.set(b[i], i);
// A menu dish gets its place 0..m-1; any other dish gets m + code (larger, ordered by code).
// A Float64Array sorts as numbers, and keys up to about 10^9 are exact.
const keys = new Float64Array(n);
for (let i = 0; i < n; i++) {
  const x = a[i];
  keys[i] = pos.has(x) ? pos.get(x) : m + x;
}
keys.sort();
const out = new Array(n);
for (let i = 0; i < n; i++) {
  const k = keys[i];
  out[i] = k < m ? b[k] : k - m;
}
process.stdout.write(out.join(" ") + "\n");
