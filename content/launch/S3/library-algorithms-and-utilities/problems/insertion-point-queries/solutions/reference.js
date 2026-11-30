// The first index with a[p] >= x, by binary search on the sorted scores. Scores are at most
// 10^9, so plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const q = data[1];
const a = data.slice(2, 2 + n);
const out = [];
for (let j = 0; j < q; j++) {
  const x = data[2 + n + j];
  let lo = 0;
  let hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  out.push(lo + (lo < n && a[lo] === x ? " YES" : " NO"));
}
process.stdout.write(out.join("\n") + "\n");
