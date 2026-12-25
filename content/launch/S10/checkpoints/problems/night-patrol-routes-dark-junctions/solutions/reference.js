const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const MOD = 1000000007;
// a * b % MOD without leaving the exact range of numbers
const times = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
// roads [u, v] from u to v, dark [t, x] with t a BigInt. Return the number of routes modulo 10^9 + 7.
function countRoutes(n, roads, dark, total) {
  const power = [Array.from({ length: n }, () => new Array(n).fill(0))];
  for (const [u, v] of roads) power[0][u - 1][v - 1] = 1;
  while (total >> BigInt(power.length) > 0n) {
    const last = power[power.length - 1];
    const next = Array.from({ length: n }, () => new Array(n).fill(0));
    for (let i = 0; i < n; i++)
      for (let h = 0; h < n; h++) {
        if (!last[i][h]) continue;
        for (let j = 0; j < n; j++) next[i][j] = (next[i][j] + times(last[i][h], last[h][j])) % MOD;
      }
    power.push(next);
  }
  const events = dark.slice().sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  events.push([total, 0]);
  let ways = new Array(n).fill(0);
  ways[0] = 1;
  let now = 0n;
  for (const [t, x] of events) {
    let gap = t - now;
    for (let j = 0; gap > 0n; j++, gap >>= 1n) {
      if (!(gap & 1n)) continue;
      const moved = new Array(n).fill(0);
      for (let a = 0; a < n; a++) {
        if (!ways[a]) continue;
        for (let b = 0; b < n; b++) moved[b] = (moved[b] + times(ways[a], power[j][a][b])) % MOD;
      }
      ways = moved;
    }
    now = t;
    if (x) ways[x - 1] = 0;
  }
  return ways.reduce((a, b) => (a + b) % MOD, 0);
}

const n = Number(data[0]);
const m = Number(data[1]);
const k = Number(data[2]);
const roads = [];
for (let i = 0; i < m; i++) roads.push([Number(data[4 + 2 * i]), Number(data[5 + 2 * i])]);
const dark = [];
for (let i = 0; i < k; i++) dark.push([BigInt(data[4 + 2 * m + 2 * i]), Number(data[5 + 2 * m + 2 * i])]);
console.log(String(countRoutes(n, roads, dark, BigInt(data[3]))));
