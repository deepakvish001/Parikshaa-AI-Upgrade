const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const MOD = 999983;
function times(a, b, n) {
  const c = [];
  for (let i = 0; i < n; i++) {
    const row = new Array(n);
    for (let j = 0; j < n; j++) {
      let s = 0;
      for (let x = 0; x < n; x++) s += a[i][x] * b[x][j];
      row[j] = s % MOD;
    }
    c.push(row);
  }
  return c;
}
// paths: [kind, u, v]; lengths are BigInt. Return one count per length.
function countRoutes(n, words, K, paths, lengths) {
  const k = words.length;
  const cap = 1000000000000000001n;
  const parts = words.map((w) => Array.from(w, (c) => c.charCodeAt(0) - 97));
  const tables = [Array.from({ length: k }, () => Array.from({ length: n }, () => new Array(n).fill(0)))];
  const sizes = [new Array(k).fill(1n)];
  for (const [kind, u, v] of paths) tables[0][kind][u - 1][v - 1]++;
  for (let t = 1; t <= K; t++) {
    const row = [];
    const lens = [];
    for (let x = 0; x < k; x++) {
      let product = tables[t - 1][parts[x][0]];
      let total = sizes[t - 1][parts[x][0]];
      for (let i = 1; i < parts[x].length; i++) {
        const y = parts[x][i];
        product = times(product, tables[t - 1][y], n);
        total += sizes[t - 1][y];
        if (total > cap) total = cap;
      }
      row.push(product);
      lens.push(total);
    }
    tables.push(row);
    sizes.push(lens);
  }
  return lengths.map((length) => {
    let left = length;
    let ways = new Array(n).fill(0);
    ways[0] = 1;
    const todo = [[K, 0]];
    while (left > 0n) {
      const [t, x] = todo.pop();
      if (sizes[t][x] <= left) {
        const after = new Array(n).fill(0);
        for (let j = 0; j < n; j++) {
          for (let i = 0; i < n; i++) after[j] += ways[i] * tables[t][x][i][j];
          after[j] %= MOD;
        }
        ways = after;
        left -= sizes[t][x];
      } else {
        for (let i = parts[x].length - 1; i >= 0; i--) todo.push([t - 1, parts[x][i]]);
      }
    }
    return ways[n - 1];
  });
}

const [n, k, K, q] = data.slice(0, 4).map(Number);
const words = data.slice(4, 4 + k);
let at = 4 + k;
const m = Number(data[at++]);
const paths = [];
for (let i = 0; i < m; i++) {
  paths.push([data[at].charCodeAt(0) - 97, Number(data[at + 1]), Number(data[at + 2])]);
  at += 3;
}
const lengths = data.slice(at, at + q).map((x) => BigInt(x));
console.log(countRoutes(n, words, K, paths, lengths).join("\n"));
