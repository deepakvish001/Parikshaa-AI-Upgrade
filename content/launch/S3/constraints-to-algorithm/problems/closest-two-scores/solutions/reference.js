// Values and gaps stay below 2^53, so plain numbers are exact. Float64Array sorts by value.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const a = new Float64Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
a.sort();
let best = a[1] - a[0];
for (let i = 1; i + 1 < n; i++) {
  const gap = a[i + 1] - a[i];
  if (gap < best) best = gap;
}
process.stdout.write(best + "\n");
