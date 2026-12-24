const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function worstCut(n, kind, cables) {
  const g = Array.from({ length: n + 1 }, () => []);
  cables.forEach(([u, v], i) => {
    g[u].push([v, i]);
    g[v].push([u, i]);
  });
  const w = [0, ...[...kind].map((c) => (c === "W" ? 1 : 0))];
  const l = [0, ...[...kind].map((c) => (c === "L" ? 1 : 0))];
  const wards = w.reduce((a, b) => a + b, 0), labs = l.reduce((a, b) => a + b, 0);
  const index = new Int32Array(n + 1), low = new Int32Array(n + 1), at = new Int32Array(n + 1);
  const came = new Int32Array(n + 1).fill(-1), work = [1];
  let clock = 1, best = 0;
  index[1] = low[1] = 1;
  while (work.length) {
    const x = work[work.length - 1];
    if (at[x] < g[x].length) {
      const [y, i] = g[x][at[x]++];
      if (i === came[x]) continue;
      if (!index[y]) {
        index[y] = low[y] = ++clock;
        came[y] = i;
        work.push(y);
      } else low[x] = Math.min(low[x], index[y]);
      continue;
    }
    work.pop();
    if (!work.length) break;
    const p = work[work.length - 1];
    low[p] = Math.min(low[p], low[x]);
    if (low[x] > index[p]) best = Math.max(best, w[x] * (labs - l[x]) + (wards - w[x]) * l[x]);
    w[p] += w[x];
    l[p] += l[x];
  }
  return best;
}

const n = Number(data[0]), m = Number(data[1]);
const cables = [];
for (let i = 0; i < m; i++) cables.push([Number(data[3 + 2 * i]), Number(data[4 + 2 * i])]);
console.log(String(worstCut(n, data[2], cables)));
