const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A key is distance * 2^17 + van index. Distances reach 2 * 10^9, so keys reach about 2.6 * 10^14,
// below 2^53: a Number holds them exactly.
const SHIFT = 131072;

let seed = 7;
function nextRand(m) {
  seed = (seed * 48271) % 2147483647; // stays below 2^53, so it is exact
  return seed % m;
}

// Return the k-th smallest key (k counts from 1) of a[lo..hi]. The keys are all different.
function selectKth(a, lo, hi, k) {
  const r = lo + nextRand(hi - lo + 1);
  let t = a[r]; a[r] = a[hi]; a[hi] = t;
  const pivot = a[hi];
  let store = lo;
  for (let j = lo; j < hi; j++) {
    if (a[j] < pivot) {
      t = a[store]; a[store] = a[j]; a[j] = t;
      store++;
    }
  }
  t = a[store]; a[store] = a[hi]; a[hi] = t;
  const smaller = store - lo;
  if (k <= smaller) return selectKth(a, lo, store - 1, k);
  if (k === smaller + 1) return pivot;
  return selectKth(a, store + 1, hi, k - smaller - 1);
}

function callVans(p, x, k) {
  const n = p.length;
  const keys = new Float64Array(n);
  for (let i = 0; i < n; i++) keys[i] = Math.abs(p[i] - x) * SHIFT + i;
  const kth = selectKth(Float64Array.from(keys), 0, n - 1, k);
  const van = (kth % SHIFT) + 1;
  // The k nearest vans are exactly the keys up to kth.
  let total = 0;
  for (let i = 0; i < n; i++) if (keys[i] <= kth) total += Math.floor(keys[i] / SHIFT);
  return [van, total];
}

const n = Number(data[0]);
const k = Number(data[1]);
const x = Number(data[2]);
const p = [];
for (let i = 0; i < n; i++) p.push(Number(data[3 + i]));
const [van, total] = callVans(p, x, k);
process.stdout.write(van + " " + total + "\n");
