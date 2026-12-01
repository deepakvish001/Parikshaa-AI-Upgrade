const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
// pm[i] = the tallest of poles 1..i+1. It never goes down, so "pm[i] >= h" is a first-true test.
const pm = new Int32Array(n);
let best = 0;
for (let i = 0; i < n; i++) {
  best = Math.max(best, data[pos++]);
  pm[i] = best;
}
const out = [];
for (let k = 0; k < q; k++) {
  const h = data[pos++];
  // first true: the first index whose prefix maximum is >= h; ans stays -1 if there is none
  let lo = 0, hi = n - 1, ans = -1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (pm[mid] >= h) {
      ans = mid + 1;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  out.push(ans);
}
process.stdout.write(out.join("\n") + "\n");
