const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;
const mulMod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
const times = (x, y) =>
  x.map((row) =>
    y[0].map((_, j) => {
      let sum = 0;
      for (let k = 0; k < y.length; k++) if (row[k]) sum = (sum + mulMod(row[k], y[k][j])) % MOD;
      return sum;
    }),
  );

// lanes holds [a, b] pairs, islands are 1..n, k is a BigInt. Return the count modulo 10^9 + 7.
function countCruises(n, m, s, t, k, lanes) {
  const table = Array.from({ length: n }, () => new Array(n).fill(0));
  for (const [a, b] of lanes) table[a - 1][b - 1] = table[b - 1][a - 1] = 1;
  s--;
  t--;
  const degree = table.map((row) => row.reduce((x, y) => x + y, 0));
  if (k === 0n) return s === t ? 1 : 0;
  if (k === 1n) return table[s][t];
  let state = new Array(2 * n);
  for (let i = 0; i < n; i++) {
    let value = 0;
    for (let j = 0; j < n; j++) value += table[i][j] * table[j][t];
    if (i === t) value -= degree[t];
    state[i] = [value];
    state[n + i] = [table[i][t]];
  }
  if (k === 2n) return state[s][0];
  let step = Array.from({ length: 2 * n }, () => new Array(2 * n).fill(0));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) step[i][j] = table[i][j];
    step[i][n + i] = (1 - degree[i] + MOD) % MOD;
    step[n + i][i] = 1;
  }
  for (let left = k - 2n; left > 0n; ) {
    if (left & 1n) state = times(step, state);
    left >>= 1n;
    if (left > 0n) step = times(step, step);
  }
  return state[s][0];
}

const [n, m, s, t] = data.slice(0, 4).map(Number);
const lanes = [];
for (let i = 0; i < m; i++) lanes.push([Number(data[5 + 2 * i]), Number(data[6 + 2 * i])]);
console.log(String(countCruises(n, m, s, t, BigInt(data[4]), lanes)));
