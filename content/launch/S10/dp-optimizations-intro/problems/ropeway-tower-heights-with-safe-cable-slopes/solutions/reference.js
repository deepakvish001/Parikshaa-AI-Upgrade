const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Tower i (0-indexed) may have any height from lo[i] to hi[i]. Return the count modulo 1000000007.
function countTowers(n, d, e, lo, hi) {
  const MOD = 1000000007;
  const top = Math.max(...hi);
  let cur = new Int32Array(top + 1);
  const p = new Int32Array(top + 1);
  for (let x = lo[0]; x <= hi[0]; x++) cur[x] = 1;
  const range = (a, b) => {
    if (a < 1) a = 1;
    if (b > top) b = top;
    if (a > b) return 0;
    return (p[b] - p[a - 1] + MOD) % MOD;
  };
  for (let i = 1; i < n; i++) {
    for (let x = 1; x <= top; x++) p[x] = (p[x - 1] + cur[x]) % MOD;
    const nxt = new Int32Array(top + 1);
    for (let x = lo[i]; x <= hi[i]; x++) {
      let ways = range(x - e, x + e);
      if (d > 0) ways = (ways - range(x - d + 1, x + d - 1) + MOD) % MOD;
      nxt[x] = ways;
    }
    cur = nxt;
  }
  let total = 0;
  for (let x = 1; x <= top; x++) total = (total + cur[x]) % MOD;
  return total;
}

const n = data[0];
const lo = [];
const hi = [];
for (let i = 0; i < n; i++) {
  lo.push(data[3 + 2 * i]);
  hi.push(data[4 + 2 * i]);
}
console.log(countTowers(n, data[1], data[2], lo, hi));
