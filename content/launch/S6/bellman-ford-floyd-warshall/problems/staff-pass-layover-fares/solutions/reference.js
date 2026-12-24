const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function passFares(n, flights, queries) {
  const d = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity)));
  for (const [u, v, w] of flights) d[u - 1][v - 1] = Math.min(d[u - 1][v - 1], w);
  const waiting = Array.from({ length: n + 1 }, () => []);
  queries.forEach((x, i) => waiting[x[2]].push(i));
  const answers = new Array(queries.length);
  for (let t = 0; t <= n; t++) {
    if (t > 0) {
      const k = t - 1;
      for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++)
          if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
    }
    for (const i of waiting[t]) {
      const x = d[queries[i][0] - 1][queries[i][1] - 1];
      answers[i] = x === Infinity ? -1 : x;
    }
  }
  return answers;
}

const [n, m, q] = data;
const flights = [];
for (let i = 0; i < m; i++) flights.push(data.slice(3 + 3 * i, 6 + 3 * i));
const queries = [];
for (let k = 0; k < q; k++) queries.push(data.slice(3 + 3 * m + 3 * k, 6 + 3 * m + 3 * k));
console.log(passFares(n, flights, queries).join("\n"));
