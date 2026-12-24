const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function stormReport(n, lines, failed) {
  const d = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity)));
  const down = new Set(failed);
  lines.forEach(([u, v, w], i) => {
    if (!down.has(i + 1) && u !== v && w < d[u - 1][v - 1]) d[u - 1][v - 1] = d[v - 1][u - 1] = w;
  });
  for (let k = 0; k < n; k++)
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++)
        if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
  const report = new Array(failed.length);
  for (let t = failed.length - 1; t >= 0; t--) {
    let cut = 0;
    let total = 0;
    for (let x = 0; x < n; x++)
      for (let y = x + 1; y < n; y++) {
        if (d[x][y] === Infinity) cut++;
        else total += d[x][y];
      }
    report[t] = [cut, total];
    const [u, v, w] = lines[failed[t] - 1];
    const a = d[u - 1].slice();
    const b = d[v - 1].slice();
    for (let x = 0; x < n; x++)
      for (let y = 0; y < n; y++) d[x][y] = Math.min(d[x][y], a[x] + w + b[y], b[x] + w + a[y]);
  }
  return report;
}

const [n, m, q] = data;
const lines = [];
for (let i = 0; i < m; i++) lines.push(data.slice(3 + 3 * i, 6 + 3 * i));
const failed = data.slice(3 + 3 * m);
console.log(stormReport(n, lines, failed).map((r) => r.join(" ")).join("\n"));
