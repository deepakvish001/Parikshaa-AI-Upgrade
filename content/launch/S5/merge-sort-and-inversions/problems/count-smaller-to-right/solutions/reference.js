const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Sorts idx[lo..hi] by score (a[idx[k]]), and adds to cnt[s] the smaller scores to the right of
// student s that are inside this part. The values never move; only the indexes do.
function countSmaller(a, idx, tmp, cnt, lo, hi) {
  if (lo >= hi) return;
  const mid = lo + Math.floor((hi - lo) / 2);
  countSmaller(a, idx, tmp, cnt, lo, mid);
  countSmaller(a, idx, tmp, cnt, mid + 1, hi);
  let i = lo, j = mid + 1, k = lo;
  while (i <= mid && j <= hi) {
    // A left student going out adds the right students already out: all strictly smaller.
    if (a[idx[i]] <= a[idx[j]]) { cnt[idx[i]] += j - (mid + 1); tmp[k++] = idx[i++]; }
    else tmp[k++] = idx[j++];
  }
  while (i <= mid) { cnt[idx[i]] += j - (mid + 1); tmp[k++] = idx[i++]; }
  while (j <= hi) tmp[k++] = idx[j++];
  for (k = lo; k <= hi; k++) idx[k] = tmp[k];
}

const n = data[0];
const a = data.slice(1, 1 + n);
const idx = Array.from({ length: n }, (_, k) => k);
const tmp = new Array(n).fill(0);
const cnt = new Array(n).fill(0);
countSmaller(a, idx, tmp, cnt, 0, n - 1);
process.stdout.write(cnt.join(" ") + "\n");
