const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);
const n = Number(data[0]);
const s = data[2];
const t = data[3];
const ans = [];
for (const c of t) {
  // First index with s[i] > c; -1 means none, then wrap round to s[0].
  let lo = 0, hi = n - 1, idx = -1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (s[mid] > c) {
      idx = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  ans.push(idx !== -1 ? s[idx] : s[0]);
}
process.stdout.write(ans.join("") + "\n");
