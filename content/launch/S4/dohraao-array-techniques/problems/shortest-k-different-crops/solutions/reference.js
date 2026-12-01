const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const a = data.slice(2, 2 + n);
// cnt[c] = how many fields of the window a[l..r] grow crop c (crop codes are 1..10^5).
const cnt = new Int32Array(100001);
let kinds = 0, best = n + 1, l = 0;
for (let r = 0; r < n; r++) {
  if (++cnt[a[r]] === 1) kinds++;
  // While a[l..r] has at least k crops, it is a valid window: record it, then drop field l.
  while (kinds >= k) {
    if (r - l + 1 < best) best = r - l + 1;
    if (--cnt[a[l]] === 0) kinds--;
    l++;
  }
}
process.stdout.write((best <= n ? best : -1) + "\n");
