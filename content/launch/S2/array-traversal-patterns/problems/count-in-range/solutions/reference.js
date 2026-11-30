const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Both ends belong to the range, so both tests use <=, joined with &&.
function countInRange(a, lo, hi) {
  let count = 0;
  for (let i = 0; i < a.length; i++) {
    if (lo <= a[i] && a[i] <= hi) count++;
  }
  return count;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const lo = Number(data[1 + n]);
const hi = Number(data[2 + n]);
process.stdout.write(countInRange(a, lo, hi) + "\n");
