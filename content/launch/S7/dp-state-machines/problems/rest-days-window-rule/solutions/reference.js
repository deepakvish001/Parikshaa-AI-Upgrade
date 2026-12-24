const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestBreaks(n, w, r, joy) {
  const size = 1 << (w - 1);
  const full = size - 1;
  const ones = new Array(size).fill(0);
  for (let m = 1; m < size; m++) ones[m] = ones[m >> 1] + (m & 1);
  let dp = new Array(size).fill(-1);
  dp[0] = 0;
  for (let i = 0; i < n; i++) {
    const next = new Array(size).fill(-1);
    for (let mask = 0; mask < size; mask++) {
      const value = dp[mask];
      if (value < 0) continue;
      const study = (mask << 1) & full;
      next[study] = Math.max(next[study], value);
      if (ones[mask] < r) {
        const off = ((mask << 1) | 1) & full;
        next[off] = Math.max(next[off], value + joy[i]);
      }
    }
    dp = next;
  }
  return Math.max(...dp);
}

console.log(bestBreaks(data[0], data[1], data[2], data.slice(3)));
