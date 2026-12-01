const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Count the stretches l..r with max - min <= d. For each r the good left ends are left..r, so we
// add r - left + 1. Two int[] deques of indices: hi (values falling) and lo (values rising).
// The total stays below 2^53, so a Number is exact.
function countSteady(v, d) {
  const n = v.length;
  const hi = new Int32Array(n);
  const lo = new Int32Array(n);
  let hh = 0, ht = 0, lh = 0, lt = 0; // heads and tails
  let left = 0;
  let total = 0;
  for (let r = 0; r < n; r++) {
    while (ht > hh && v[hi[ht - 1]] <= v[r]) ht--;
    hi[ht++] = r;
    while (lt > lh && v[lo[lt - 1]] >= v[r]) lt--;
    lo[lt++] = r;
    while (v[hi[hh]] - v[lo[lh]] > d) {
      left++; // the stretch left..r is too shaky: drop the oldest reading
      if (hi[hh] < left) hh++;
      if (lo[lh] < left) lh++;
    }
    total += r - left + 1;
  }
  return total;
}

const n = Number(data[0]);
const d = Number(data[1]);
const v = data.slice(2, 2 + n).map(Number);
process.stdout.write(String(countSteady(v, d)) + "\n");
