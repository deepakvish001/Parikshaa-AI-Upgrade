const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function helpedPairs(n, lines, proposals) {
  const d = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity)));
  for (const [u, v, w] of lines) {
    if (u !== v && w < d[u - 1][v - 1]) d[u - 1][v - 1] = d[v - 1][u - 1] = w;
  }
  for (let k = 0; k < n; k++)
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++)
        if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
  return proposals.map(([a, b, w]) => {
    let helped = 0;
    for (let x = 0; x < n; x++)
      for (let y = x + 1; y < n; y++) {
        const through = Math.min(d[x][a - 1] + w + d[b - 1][y], d[x][b - 1] + w + d[a - 1][y]);
        if (through < d[x][y]) helped++;
      }
    return helped;
  });
}

const [n, m, q] = data;
const rows = [];
for (let i = 0; i < m + q; i++) rows.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(helpedPairs(n, rows.slice(0, m), rows.slice(m)).join("\n"));
