const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Values and a[j] + k stay below 3 * 10^9 in size and the answer below 2 * 10^10: Numbers are exact.
let tmp = [];

// Sort a[lo..hi] and return the pairs i < j inside it with a[i] - a[j] > k.
function sortCount(a, lo, hi, k) {
  if (lo >= hi) return 0;
  const mid = lo + ((hi - lo) >> 1);
  let total = sortCount(a, lo, mid, k) + sortCount(a, mid + 1, hi, k);
  // Cross pairs: for a[j], the good left items are a[p..mid], the ones with a[p] > a[j] + k.
  let p = lo;
  for (let j = mid + 1; j <= hi; j++) {
    while (p <= mid && a[p] <= a[j] + k) p++;
    total += mid - p + 1;
  }
  let i = lo;
  let j = mid + 1;
  let w = lo;
  while (i <= mid && j <= hi) {
    if (a[i] <= a[j]) tmp[w++] = a[i++];
    else tmp[w++] = a[j++];
  }
  while (i <= mid) tmp[w++] = a[i++];
  while (j <= hi) tmp[w++] = a[j++];
  for (w = lo; w <= hi; w++) a[w] = tmp[w];
  return total;
}

function countDropPairs(a, k) {
  const b = a.slice(); // works on a copy: the caller's array stays as it is
  tmp = new Array(b.length).fill(0);
  return sortCount(b, 0, b.length - 1, k);
}

const n = Number(data[0]);
const k = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[2 + i]));
process.stdout.write(String(countDropPairs(a, k)) + "\n");
