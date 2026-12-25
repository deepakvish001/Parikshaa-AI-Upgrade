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
const times = (x, y) => x.map((line) => rowTimes(line, y));
const plus = (x, y) => x.map((v, j) => (v + y[j]) % MOD);

// L is a BigInt; fountains are numbered from 1; each edge is [u, v, r].
function totalArches(n, edges, L, s, t) {
  let A = Array.from({ length: n }, () => new Array(n).fill(0));
  let D = Array.from({ length: n }, () => new Array(n).fill(0));
  for (const [u, v, r] of edges) {
    A[u - 1][v - 1]++;
    D[u - 1][v - 1] += r;
  }
  let ways = new Array(n).fill(0);
  let arches = new Array(n).fill(0);
  ways[s - 1] = 1;
  for (; L > 0n; L >>= 1n) {
    if (L & 1n) {
      arches = plus(rowTimes(ways, D), rowTimes(arches, A));
      ways = rowTimes(ways, A);
    }
    const left = times(A, D);
    const right = times(D, A);
    D = left.map((line, i) => plus(line, right[i]));
    A = times(A, A);
  }
  return arches[t - 1];
}

const [n, m, s, t] = [0, 1, 3, 4].map((i) => Number(data[i]));
const edges = [];
for (let i = 0; i < m; i++) edges.push([0, 1, 2].map((k) => Number(data[5 + 3 * i + k])));
console.log(totalArches(n, edges, BigInt(data[2]), s, t));
