const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], m = data[pos++], q = data[pos++];
// Serials are at most 10^9, so plain Numbers hold them exactly.
const A = data.slice(pos, pos + n);
pos += n;
const B = data.slice(pos, pos + m);
pos += m;
const out = [];
for (let t = 0; t < q; t++) {
  const a = data[pos++], b = data[pos++], k = data[pos++];
  // smallest i in [lo, hi] with B[k - i - 1] <= A[i]; i stubs from A, k - i from B
  let lo = Math.max(0, k - b), hi = Math.min(a, k) - 1, best = Math.min(a, k);
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    const j = k - mid;
    if (B[j - 1] <= A[mid]) { best = mid; hi = mid - 1; }
    else lo = mid + 1;
  }
  const i = best, j = k - i;
  let ans = 0;
  if (i > 0) ans = A[i - 1];
  if (j > 0 && B[j - 1] > ans) ans = B[j - 1];
  out.push(ans);
}
process.stdout.write(out.join("\n") + "\n");
