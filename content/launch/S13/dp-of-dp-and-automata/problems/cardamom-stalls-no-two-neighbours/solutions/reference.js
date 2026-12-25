const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

// lo[i] and hi[i] are the smallest and the largest quality at stall i (from 0).
function totalBest(n, lo, hi) {
  const top = Math.max(...hi);
  const cnt = new Array(top + 1).fill(0);
  cnt[0] = 1;
  let total = 0;
  for (let i = 0; i < n; i++) {
    const low = lo[i], high = hi[i];
    const diff = new Array(top + 2).fill(0);
    let zero = 0;
    for (let d = 0; d <= top; d++) {
      const c = cnt[d];
      if (c === 0) continue;
      if (high <= d) {
        zero += c * (high - low + 1);
        continue;
      }
      if (low <= d) {
        zero += c * (d - low + 1);
        diff[1] += c;
      } else {
        diff[low - d] += c;
      }
      diff[high - d + 1] -= c;
    }
    cnt[0] = zero % MOD;
    let run = 0, gain = 0;
    for (let d = 1; d <= top; d++) {
      run += diff[d];
      cnt[d] = run % MOD;
      gain += d * cnt[d];
    }
    total = (total * (high - low + 1) + gain) % MOD;
  }
  return total;
}

const n = data[0];
const lo = [], hi = [];
for (let i = 0; i < n; i++) {
  lo.push(data[1 + 2 * i]);
  hi.push(data[2 + 2 * i]);
}
console.log(totalBest(n, lo, hi));
