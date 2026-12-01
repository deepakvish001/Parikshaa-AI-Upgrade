const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Sorts a[lo..hi] (both ends included) and returns the number of jumps inside it.
// The recursion is only about 17 calls deep for 7 * 10^4 numbers.
function sortCount(a, tmp, lo, hi) {
  // Base case: one number is already sorted, and it has no jumps.
  if (lo >= hi) return 0;
  const mid = lo + Math.floor((hi - lo) / 2);
  // Leap of faith: both halves come back sorted, with their own jumps counted.
  let jumps = sortCount(a, tmp, lo, mid) + sortCount(a, tmp, mid + 1, hi);
  let i = lo, j = mid + 1, k = lo;
  while (i <= mid && j <= hi) {
    // A tie goes to the left half; a right number that goes first is one jump.
    if (a[i] <= a[j]) tmp[k++] = a[i++];
    else { tmp[k++] = a[j++]; jumps++; }
  }
  while (i <= mid) tmp[k++] = a[i++];
  while (j <= hi) tmp[k++] = a[j++];
  for (k = lo; k <= hi; k++) a[k] = tmp[k];
  return jumps;
}

const n = data[0];
const a = data.slice(1, 1 + n);
const tmp = new Array(n).fill(0);
const jumps = sortCount(a, tmp, 0, n - 1);
process.stdout.write(a.join(" ") + "\n" + jumps + "\n");
