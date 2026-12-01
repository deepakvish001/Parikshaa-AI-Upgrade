const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Every prefix sum is at most 2 * 10^14 in size and L, R at most 10^15, far below 2^53, so Numbers are exact.
let tmp = [];

// Sort p[lo..hi] and return the pairs i < j inside it with L <= p[j] - p[i] <= R.
function sortCount(p, lo, hi, L, R) {
  if (lo >= hi) return 0;
  const mid = lo + ((hi - lo) >> 1);
  let total = sortCount(p, lo, mid, L, R) + sortCount(p, mid + 1, hi, L, R);
  // Cross pairs: for p[j], the good p[i] are the left items in [p[j] - R, p[j] - L].
  let first = lo;
  let past = lo;
  for (let j = mid + 1; j <= hi; j++) {
    while (first <= mid && p[first] < p[j] - R) first++;
    while (past <= mid && p[past] <= p[j] - L) past++;
    total += past - first;
  }
  let i = lo;
  let j = mid + 1;
  let k = lo;
  while (i <= mid && j <= hi) {
    if (p[i] <= p[j]) tmp[k++] = p[i++];
    else tmp[k++] = p[j++];
  }
  while (i <= mid) tmp[k++] = p[i++];
  while (j <= hi) tmp[k++] = p[j++];
  for (k = lo; k <= hi; k++) p[k] = tmp[k];
  return total;
}

function countRangeSums(a, L, R) {
  const n = a.length;
  const p = new Array(n + 1).fill(0);
  for (let r = 0; r < n; r++) p[r + 1] = p[r] + a[r];
  tmp = new Array(n + 1).fill(0);
  return sortCount(p, 0, n, L, R);
}

const n = Number(data[0]);
const L = Number(data[1]);
const R = Number(data[2]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[3 + i]));
process.stdout.write(String(countRangeSums(a, L, R)) + "\n");
