const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestPay(g, k, l, r, p) {
  const n = l.length;
  const ads = r.map((end, i) => [end, l[i], p[i]]);
  ads.sort((a, b) => a[0] - b[0]);
  const before = ads.map((ad) => {
    let lo = 0, hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ads[mid][0] <= ad[1] - g) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  });
  let row = new Array(n + 1).fill(0);
  for (let used = 0; used < Math.min(k, n); used++) {
    const now = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) now[i + 1] = Math.max(now[i], row[before[i]] + ads[i][2]);
    row = now;
  }
  return row[n];
}

const [n, k, g] = data;
const col = (j) => Array.from({ length: n }, (_, i) => data[3 + 3 * i + j]);
console.log(String(bestPay(g, k, col(0), col(1), col(2))));
