const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], d = data[1];
const a = data.slice(2, 2 + n);   // joining days, non-decreasing
// The count is at most about 2 * 10^10, far below 2^53, so a plain number holds it exactly.
let cnt = 0;
for (let i = 0; i < n; i++) {
  const need = a[i] + d;
  // j = the first index after i with a[j] >= need (first true; n when there is none)
  let lo = i + 1, hi = n - 1, j = n;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] >= need) { j = mid; hi = mid - 1; }
    else lo = mid + 1;
  }
  cnt += n - j;
}
process.stdout.write(cnt + "\n");
