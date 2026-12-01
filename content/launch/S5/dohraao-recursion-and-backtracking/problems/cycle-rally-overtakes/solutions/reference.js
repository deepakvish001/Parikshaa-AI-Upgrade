const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0).map(Number);

// Finish times stay below about 1.1 * 10^8 and the answer below 5 * 10^9,
// both far under 2^53, so Numbers are exact here.
const n = data[0];
const g = data[1];
const dist = data[2];
const f = new Array(n);
for (let k = 0; k < n; k++) f[k] = k * g + dist * data[3 + k];
const buf = new Array(n);

// Sorts f[lo..hi) and returns the pairs i < j with f[i] > f[j].
function sortCount(lo, hi) {
  if (hi - lo === 1) return 0;
  const mid = (lo + hi) >> 1;
  const left = sortCount(lo, mid);
  const right = sortCount(mid, hi);
  let i = lo;
  let j = mid;
  let k = lo;
  let cross = 0;
  while (i < mid && j < hi) {
    if (f[i] <= f[j]) buf[k++] = f[i++]; // equal finish: not an overtake
    else {
      buf[k++] = f[j++];
      cross += mid - i;
    }
  }
  while (i < mid) buf[k++] = f[i++];
  while (j < hi) buf[k++] = f[j++];
  for (let t = lo; t < hi; t++) f[t] = buf[t];
  return left + right + cross;
}

process.stdout.write(String(sortCount(0, n)) + "\n");
