const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Sorts a[lo..hi] (both ends included) and returns the pairs i < j inside it with a[i] > 2 * a[j].
// Values up to 4 * 10^9 and counts up to 5 * 10^9 are far below 2^53, so Numbers are exact.
function countPairs(a, tmp, lo, hi) {
  if (lo >= hi) return 0;
  const mid = lo + Math.floor((hi - lo) / 2);
  let cnt = countPairs(a, tmp, lo, mid) + countPairs(a, tmp, mid + 1, hi);
  // Pass 1: count the pairs across with a pointer that only moves right.
  let i = lo;
  for (let j = mid + 1; j <= hi; j++) {
    while (i <= mid && a[i] <= 2 * a[j]) i++;
    cnt += mid - i + 1;
  }
  // Pass 2: the ordinary merge.
  let j = mid + 1, k = lo;
  i = lo;
  while (i <= mid && j <= hi) {
    if (a[i] <= a[j]) tmp[k++] = a[i++];
    else tmp[k++] = a[j++];
  }
  while (i <= mid) tmp[k++] = a[i++];
  while (j <= hi) tmp[k++] = a[j++];
  for (k = lo; k <= hi; k++) a[k] = tmp[k];
  return cnt;
}

const n = data[0];
const a = data.slice(1, 1 + n);
const tmp = new Array(n).fill(0);
process.stdout.write(countPairs(a, tmp, 0, n - 1) + "\n");
