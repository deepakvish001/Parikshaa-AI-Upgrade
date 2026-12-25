const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const MOD = 1000000007;
function times(x, y) {
  const q = Math.floor((x * y) / MOD);
  let r = (Math.imul(x, y) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  return r >= MOD ? r - MOD : r;
}
// trails[i] = [a, b], posts are 1-based; steps is a BigInt. Return the number of routes modulo 1000000007.
function countRoutes(n, trails, s, t, steps) {
  const adj = Array.from({ length: n }, () => new Array(n).fill(0));
  const deg = new Array(n).fill(0);
  for (const [a, b] of trails) {
    adj[a - 1][b - 1] = adj[b - 1][a - 1] = 1;
    deg[a - 1]++;
    deg[b - 1]++;
  }
  s--;
  t--;
  if (steps === 0n) return s === t ? 1 : 0;
  if (steps === 1n) return adj[s][t];
  const size = 2 * n;
  let vec = new Array(size).fill(0);
  for (let i = 0; i < n; i++) vec[n + i] = adj[i][t];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) vec[i] += adj[i][j] * adj[j][t];
  vec[t] -= deg[t];
  vec = vec.map((v) => ((v % MOD) + MOD) % MOD);
  let step = Array.from({ length: size }, () => new Array(size).fill(0));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) step[i][j] = adj[i][j];
    step[i][n + i] = (MOD + 1 - deg[i]) % MOD;
    step[n + i][i] = 1;
  }
  let power = steps - 2n;
  while (power > 0n) {
    if (power & 1n) vec = step.map((row) => row.reduce((acc, v, j) => (acc + times(v, vec[j])) % MOD, 0));
    power >>= 1n;
    if (power > 0n) {
      const sq = Array.from({ length: size }, () => new Array(size).fill(0));
      for (let i = 0; i < size; i++)
        for (let k = 0; k < size; k++) {
          const v = step[i][k];
          if (v === 0) continue;
          for (let j = 0; j < size; j++) sq[i][j] = (sq[i][j] + times(v, step[k][j])) % MOD;
        }
      step = sq;
    }
  }
  return vec[s];
}

const [n, m, s, t] = data.slice(0, 4).map(Number);
const trails = [];
for (let i = 0; i < m; i++) trails.push([Number(data[5 + 2 * i]), Number(data[6 + 2 * i])]);
console.log(String(countRoutes(n, trails, s, t, BigInt(data[4]))));
