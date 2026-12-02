const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], S = data[pos++];
// Every prefix sum is at most 2 * 10^14 in size and need = pre - S at most 1.2 * 10^15,
// both below 2^53, so plain Numbers hold them exactly.
// best[i] = max(pre[0..i]) never goes down, so it can be binary searched.
const best = new Float64Array(n + 1);
let pre = 0, ans = 0;
for (let r = 1; r <= n; r++) {
  pre += data[pos++];
  const need = pre - S;
  let lo = 0, hi = r - 1, l = r;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (best[mid] >= need) {
      l = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  if (r - l > ans) ans = r - l;
  best[r] = Math.max(best[r - 1], pre);
}
process.stdout.write(ans + "\n");
