// Totals reach 2 * 10^10, below 2^53, so Number is exact here. A Float64Array keeps 2^20 totals compactly.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const t = data[1];
const sums = new Float64Array(1 << n);
let size = 1;
for (let j = 0; j < n; j++) {
  const x = data[2 + j];
  for (let i = 0; i < size; i++) sums[size + i] = sums[i] + x;
  size *= 2;
}
let found = false;
for (let i = 0; i < size; i++) if (sums[i] === t) { found = true; break; }
process.stdout.write((found ? "YES" : "NO") + "\n");
