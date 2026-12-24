const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function lossAnswers(n, lines, queries) {
  const d = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity)));
  for (const [u, v, w] of lines) {
    if (w < d[u - 1][v - 1]) d[u - 1][v - 1] = d[v - 1][u - 1] = w;
  }
  for (let k = 0; k < n; k++)
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++)
        if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
  return queries.map(([a, b]) => (d[a - 1][b - 1] === Infinity ? -1 : d[a - 1][b - 1]));
}

const [n, m, q] = data;
const lines = [];
for (let i = 0; i < m; i++) lines.push(data.slice(3 + 3 * i, 6 + 3 * i));
const queries = [];
for (let k = 0; k < q; k++) queries.push(data.slice(3 + 3 * m + 2 * k, 5 + 3 * m + 2 * k));
console.log(lossAnswers(n, lines, queries).join("\n"));
