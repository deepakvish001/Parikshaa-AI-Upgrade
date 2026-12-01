const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Sorts a[lo..hi] (both ends included) and returns the pairs i < j inside it with a[i] > a[j].
// The counts stay below 5 * 10^9, far under 2^53, so a Number is exact.
function countInversions(a, tmp, lo, hi) {
  // Base case: one student has no pair.
  if (lo >= hi) return 0;
  const mid = lo + Math.floor((hi - lo) / 2);
  // Leap of faith: pairs inside each half are counted, and each half comes back sorted.
  let inv = countInversions(a, tmp, lo, mid) + countInversions(a, tmp, mid + 1, hi);
  let i = lo, j = mid + 1, k = lo;
  while (i <= mid && j <= hi) {
    // A tie goes left (no swap). A smaller right number passes mid - i + 1 waiting left numbers.
    if (a[i] <= a[j]) tmp[k++] = a[i++];
    else { inv += mid - i + 1; tmp[k++] = a[j++]; }
  }
  while (i <= mid) tmp[k++] = a[i++];
  while (j <= hi) tmp[k++] = a[j++];
  for (k = lo; k <= hi; k++) a[k] = tmp[k];
  return inv;
}

const t = data[0];
let pos = 1;
const out = [];
for (let q = 0; q < t; q++) {
  const n = data[pos];
  const heights = data.slice(pos + 1, pos + 1 + n);
  pos += 1 + n;
  const tmp = new Array(n).fill(0);
  const up = countInversions(heights.slice(), tmp, 0, n - 1);
  // Tallest first = inversions of the negated heights.
  const down = countInversions(heights.map((x) => -x), tmp, 0, n - 1);
  out.push(up + " " + down);
}
process.stdout.write(out.join("\n") + "\n");
