const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function offerSavings(n, quotes, offers) {
  const up = new Int32Array(n + 1), paid = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1);
  for (let i = 0; i <= n; i++) {
    up[i] = i;
    paid[i] = 1000000000;
  }
  quotes.sort((a, b) => a[2] - b[2]);
  for (let [u, v, c] of quotes) {
    while (up[u] !== u) u = up[u];
    while (up[v] !== v) v = up[v];
    if (u === v) continue;
    if (size[u] > size[v]) [u, v] = [v, u];
    up[u] = v;
    paid[u] = c;
    size[v] += size[u];
  }
  return offers.map(([u, v, c]) => {
    let dearest = 0;
    while (u !== v) {
      if (paid[u] > paid[v]) [u, v] = [v, u];
      dearest = paid[u];
      u = up[u];
    }
    return Math.max(0, dearest - c);
  });
}

const [n, m, q] = data;
const rows = [];
for (let i = 0; i < m + q; i++) rows.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(offerSavings(n, rows.slice(0, m), rows.slice(m)).join("\n"));
