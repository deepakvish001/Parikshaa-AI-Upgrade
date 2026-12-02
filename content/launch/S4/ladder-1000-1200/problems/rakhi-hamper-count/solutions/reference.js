const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), k = Number(data[1]);
const a = new Array(n), b = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
for (let i = 0; i < n; i++) b[i] = Number(data[2 + n + i]);
// a[i] * x stays at most b[i] + k <= 2 * 10^9 and the running total stops just past k,
// so every number is exact in a JavaScript number (2^53).
function canPack(x) {
  let need = 0;
  for (let i = 0; i < n; i++) {
    const want = a[i] * x;
    if (want > b[i]) {
      need += want - b[i];
      if (need > k) return false;
    }
  }
  return true;
}
let lo = Infinity, hi = Infinity;
for (let i = 0; i < n; i++) {
  lo = Math.min(lo, Math.floor(b[i] / a[i]));
  hi = Math.min(hi, Math.floor((b[i] + k) / a[i]));
}
let ans = lo;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (canPack(mid)) {
    ans = mid;
    lo = mid + 1;
  } else {
    hi = mid - 1;
  }
}
process.stdout.write(ans + "\n");
