const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function smallestTanks(n, legs, queries) {
  const d = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity)));
  for (const [u, v, w] of legs) d[u - 1][v - 1] = Math.min(d[u - 1][v - 1], w);
  for (let k = 0; k < n; k++)
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const through = d[i][k] > d[k][j] ? d[i][k] : d[k][j];
        if (through < d[i][j]) d[i][j] = through;
      }
  return queries.map(([a, b]) => {
    let best = a === b ? 0 : Infinity;
    for (const [u, v] of legs) best = Math.min(best, Math.max(d[a - 1][u - 1], d[v - 1][b - 1]));
    return best === Infinity ? -1 : best;
  });
}

const [n, m, q] = data;
const legs = [];
for (let i = 0; i < m; i++) legs.push(data.slice(3 + 3 * i, 6 + 3 * i));
const queries = [];
for (let k = 0; k < q; k++) queries.push(data.slice(3 + 3 * m + 2 * k, 5 + 3 * m + 2 * k));
console.log(smallestTanks(n, legs, queries).join("\n"));
