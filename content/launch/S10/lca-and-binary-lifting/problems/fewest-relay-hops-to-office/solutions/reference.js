const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// range[i] is the range of pole i. Each request is [u, v]. Return one number per request.
function fewestHops(n, parent, range, requests) {
  let levels = 1;
  while (1 << levels <= n) levels++;
  const table = () => Array.from({ length: levels }, () => new Int32Array(n + 1));
  const up = table();
  const best = table();
  const hop = table();
  const depth = new Int32Array(n + 1);
  const top = new Int32Array(n + 1);
  const higher = (a, b) => (top[b] < top[a] ? b : a);
  for (let i = 1; i <= n; i++) {
    up[0][i] = i === 1 ? 1 : parent[i];
    depth[i] = i === 1 ? 0 : depth[parent[i]] + 1;
    top[i] = Math.max(0, depth[i] - range[i]);
    best[0][i] = i;
  }
  for (let k = 1; k < levels; k++)
    for (let i = 1; i <= n; i++) {
      up[k][i] = up[k - 1][up[k - 1][i]];
      best[k][i] = higher(best[k - 1][i], best[k - 1][up[k - 1][i]]);
    }
  for (let i = 1; i <= n; i++) {
    let x = i;
    let chosen = i;
    const count = Math.min(range[i], depth[i]) + 1;
    for (let k = 0; k < levels; k++)
      if ((count >> k) & 1) {
        chosen = higher(chosen, best[k][x]);
        x = up[k][x];
      }
    hop[0][i] = chosen;
  }
  for (let k = 1; k < levels; k++) for (let i = 1; i <= n; i++) hop[k][i] = hop[k - 1][hop[k - 1][i]];
  return requests.map(([u, v]) => {
    const goal = depth[v];
    if (u === v) return 0;
    if (top[u] <= goal) return 1;
    let x = u;
    let done = 0;
    for (let k = levels - 1; k >= 0; k--) {
      const y = hop[k][x];
      if (top[y] > goal) {
        x = y;
        done += 1 << k;
      }
    }
    return top[hop[0][x]] <= goal ? done + 2 : -1;
  });
}

const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
let at = n > 1 ? n + 1 : 2;
const range = [0, ...data.slice(at, at + n)];
at += n;
const requests = [];
for (let t = 0; t < q; t++, at += 2) requests.push([data[at], data[at + 1]]);
console.log(fewestHops(n, parent, range, requests).join("\n"));
