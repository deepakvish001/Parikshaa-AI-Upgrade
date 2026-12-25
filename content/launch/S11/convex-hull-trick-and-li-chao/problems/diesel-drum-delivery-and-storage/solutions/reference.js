const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The four arrays are indexed from 0. Return the smallest total cost.
function dieselBill(n, need, price, fee, keep) {
  const total = [];
  let litres = 0;
  for (const d of need) total.push((litres += d));
  const slope = new Array(4 * n).fill(0);
  const base = new Array(4 * n).fill(null);
  let dp = 0;
  let kept = 0;
  let weighted = 0;
  let before = 0;
  for (let i = 0; i < n; i++) {
    let m = price[i] - kept;
    let c = dp + fee[i] - m * before - weighted;
    let node = 1;
    let lo = 0;
    let hi = n - 1;
    while (true) {
      if (base[node] === null) {
        slope[node] = m;
        base[node] = c;
        break;
      }
      const mid = (lo + hi) >> 1;
      if (m * total[mid] + c < slope[node] * total[mid] + base[node]) {
        [m, slope[node]] = [slope[node], m];
        [c, base[node]] = [base[node], c];
      }
      if (lo === hi) break;
      if (m * total[lo] + c < slope[node] * total[lo] + base[node]) {
        node = 2 * node;
        hi = mid;
      } else {
        node = 2 * node + 1;
        lo = mid + 1;
      }
    }
    weighted += need[i] * kept;
    before = total[i];
    node = 1;
    lo = 0;
    hi = n - 1;
    let best = Infinity;
    while (base[node] !== null) {
      best = Math.min(best, slope[node] * before + base[node]);
      if (lo === hi) break;
      const mid = (lo + hi) >> 1;
      if (i <= mid) {
        node = 2 * node;
        hi = mid;
      } else {
        node = 2 * node + 1;
        lo = mid + 1;
      }
    }
    const cost = best + weighted;
    dp = need[i] === 0 ? Math.min(dp, cost) : cost;
    kept += keep[i];
  }
  return dp;
}

const n = data[0];
const column = (k) => Array.from({ length: n }, (_, i) => data[1 + 4 * i + k]);
console.log(String(dieselBill(n, column(0), column(1), column(2), column(3))));
