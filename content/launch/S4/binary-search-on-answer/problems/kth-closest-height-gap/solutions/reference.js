const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
// k is at most about 5 * 10^9 and heights at most 10^6: plain Numbers are exact.
const h = Float64Array.from(data.slice(2, 2 + n)).sort();

// Pairs with gap <= x on sorted heights, by 2 pointers; stops once k pairs are found.
function pairsWithin(x) {
  let total = 0, i = 0;
  for (let j = 0; j < n; j++) {
    while (h[j] - h[i] > x) i++;
    total += j - i;
    if (total >= k) break;
  }
  return total;
}

// First true: the smallest gap x with at least k pairs whose gap is <= x.
let lo = 0, hi = h[n - 1] - h[0], ans = hi;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (pairsWithin(mid) >= k) {
    ans = mid;
    hi = mid - 1;
  } else {
    lo = mid + 1;
  }
}
process.stdout.write(ans + "\n");
