const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function gridReport(n, lines) {
  const low = new Array(n + 1).fill(Infinity);
  low[1] = 0;
  for (let round = 1; round < n; round++) {
    let changed = false;
    for (const [u, v, w] of lines) {
      if (low[u] + w < low[v]) {
        low[v] = low[u] + w;
        changed = true;
      }
    }
    if (!changed) break;
  }
  const out = Array.from({ length: n + 1 }, () => []);
  const bad = new Array(n + 1).fill(false);
  const queue = [];
  for (const [u, v, w] of lines) {
    out[u].push(v);
    if (low[u] + w < low[v] && !bad[v]) {
      bad[v] = true;
      queue.push(v);
    }
  }
  for (let head = 0; head < queue.length; head++) {
    for (const y of out[queue[head]]) {
      if (!bad[y]) {
        bad[y] = true;
        queue.push(y);
      }
    }
  }
  let dark = 0, priced = 0, total = 0;
  for (let v = 1; v <= n; v++) {
    if (low[v] === Infinity) dark++;
    else if (!bad[v]) {
      priced++;
      total += low[v];
    }
  }
  return [dark, n - dark - priced, priced, total];
}

const n = data[0], m = data[1];
const lines = [];
for (let i = 0; i < m; i++) lines.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(gridReport(n, lines).join(" "));
