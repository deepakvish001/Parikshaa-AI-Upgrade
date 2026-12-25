const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// links holds [u, v, d], queries holds [u, v, k]. Return one range for each question.
function smallestRange(n, radar, links, queries) {
  const far = Infinity;
  const par = Array.from({ length: n + 1 }, (_, i) => i);
  const when = new Array(n + 1).fill(far);
  const size = new Array(n + 1).fill(1);
  const times = Array.from({ length: n + 1 }, () => [0]);
  const counts = [[0], ...radar.map((x) => [x])];
  for (let [u, v, d] of [...links].sort((a, b) => a[2] - b[2])) {
    while (par[u] !== u) u = par[u];
    while (par[v] !== v) v = par[v];
    if (u === v) continue;
    if (size[u] < size[v]) [u, v] = [v, u];
    par[v] = u;
    when[v] = d;
    size[u] += size[v];
    times[u].push(d);
    counts[u].push(counts[u][counts[u].length - 1] + counts[v][counts[v].length - 1]);
  }
  return queries.map(([x, y, k]) => {
    let low = 0;
    while (x !== y) {
      if (when[x] > when[y]) [x, y] = [y, x];
      if (when[x] === far) return -1;
      low = Math.max(low, when[x]);
      x = par[x];
    }
    for (;;) {
      const have = counts[x];
      if (have[have.length - 1] >= k) {
        let lo = 0, hi = have.length - 1;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (have[mid] < k) lo = mid + 1;
          else hi = mid;
        }
        return Math.max(low, times[x][lo]);
      }
      if (when[x] === far) return -1;
      low = Math.max(low, when[x]);
      x = par[x];
    }
  });
}

const [n, m, q] = data;
const radar = data.slice(3, 3 + n);
const links = [], queries = [];
let at = 3 + n;
for (let i = 0; i < m; i++, at += 3) links.push(data.slice(at, at + 3));
for (let i = 0; i < q; i++, at += 3) queries.push(data.slice(at, at + 3));
console.log(smallestRange(n, radar, links, queries).join("\n"));
