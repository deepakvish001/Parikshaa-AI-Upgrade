const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

const mulMod = (x, y) => (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
function rowTimes(row, matrix) {
  const out = new Array(row.length).fill(0);
  for (let i = 0; i < row.length; i++) {
    if (row[i] === 0) continue;
    for (let j = 0; j < row.length; j++) out[j] = (out[j] + mulMod(row[i], matrix[i][j])) % MOD;
  }
  return out;
}
function walks(matrix, L, s, t) {
  let row = new Array(matrix.length).fill(0);
  row[s] = 1;
  while (L > 0n) {
    if (L & 1n) row = rowTimes(row, matrix);
    matrix = matrix.map((line) => rowTimes(line, matrix));
    L >>= 1n;
  }
  return row[t];
}

// L is a BigInt; plots are numbered from 1; each edge is [u, v].
function countWalks(n, edges, L, s, t, w) {
  const every = Array.from({ length: n }, () => new Array(n).fill(0));
  for (const [u, v] of edges) every[u - 1][v - 1]++;
  const dry = every.map((line, i) => line.map((x, j) => (i === w - 1 || j === w - 1 ? 0 : x)));
  return (walks(every, L, s - 1, t - 1) - walks(dry, L, s - 1, t - 1) + MOD) % MOD;
}

const [n, m, s, t, w] = [0, 1, 3, 4, 5].map((i) => Number(data[i]));
const edges = [];
for (let i = 0; i < m; i++) edges.push([Number(data[6 + 2 * i]), Number(data[7 + 2 * i])]);
console.log(countWalks(n, edges, BigInt(data[2]), s, t, w));
