const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of best ways to pair the bricks, modulo 998244353.
function countSplits(n, weight) {
  const mod = 998244353n;
  const a = Int32Array.from(weight).sort();
  let limit = 0;
  for (let i = 0; i < n / 2; i++) limit = Math.max(limit, a[i] + a[n - 1 - i]);
  let result = 1n;
  let k = 0;
  while (k < n && 2 * a[n - 1 - k] > limit) {
    const rest = limit - a[n - 1 - k];
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] <= rest) lo = mid + 1;
      else hi = mid;
    }
    result = (result * BigInt(lo - k)) % mod;
    k++;
  }
  for (let choices = n - 2 * k - 1; choices > 0; choices -= 2) result = (result * BigInt(choices)) % mod;
  return Number(result);
}

const n = data[0];
console.log(countSplits(n, data.slice(1, n + 1)));
