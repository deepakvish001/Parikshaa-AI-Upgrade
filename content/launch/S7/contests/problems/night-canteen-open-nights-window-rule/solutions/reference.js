const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestProfit(v, w, lo, hi) {
  const half = 1 << (w - 1);
  const ones = [];
  for (let m = 0; m < 2 * half; m++) ones.push(m === 0 ? 0 : ones[m >> 1] + (m & 1));
  let dp = new Array(half).fill(-Infinity);
  dp[0] = 0;
  for (let i = 0; i < v.length; i++) {
    const nw = new Array(half).fill(-Infinity);
    for (let mask = 0; mask < half; mask++) {
      if (dp[mask] === -Infinity) continue;
      for (let bit = 0; bit < 2; bit++) {
        const block = mask * 2 + bit;
        if (i >= w - 1 && (ones[block] < lo || ones[block] > hi)) continue;
        const key = block & (half - 1);
        nw[key] = Math.max(nw[key], dp[mask] + bit * v[i]);
      }
    }
    dp = nw;
  }
  return Math.max(...dp);
}

const [n, w, lo, hi] = data;
console.log(String(bestProfit(data.slice(4, 4 + n), w, lo, hi)));
