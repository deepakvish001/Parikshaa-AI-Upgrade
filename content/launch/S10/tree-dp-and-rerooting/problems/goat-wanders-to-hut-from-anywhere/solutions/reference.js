const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// trails holds [u, v, t, w]. Return n expected times for villages 1..n.
function wanderTimes(n, huts, trails) {
  const near = Array.from({ length: n + 1 }, () => []);
  const top = new Float64Array(n + 1);
  for (const [u, v, t, w] of trails) {
    near[u].push([v, w]);
    near[v].push([u, w]);
    top[u] += t * w;
    top[v] += t * w;
  }
  const hut = new Uint8Array(n + 1);
  for (const h of huts) hut[h] = 1;
  const parent = new Int32Array(n + 1);
  const up = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const u = order[i];
    for (const [v, w] of near[u]) {
      if (v !== parent[u]) {
        parent[v] = u;
        up[v] = w;
        order.push(v);
      }
    }
  }
  const away = new Float64Array(n + 1);
  const a = new Float64Array(n + 1);
  const b = new Float64Array(n + 1);
  const open = new Float64Array(n + 1);
  for (let i = n - 1; i >= 0; i--) {
    const v = order[i];
    const p = parent[v];
    if (hut[v]) {
      open[v] = 1;
    } else {
      const below = up[v] + away[v];
      if (below > 0) {
        a[v] = top[v] / below;
        b[v] = up[v] / below;
        open[v] = away[v] / below;
      }
    }
    if (p) {
      top[p] += up[v] * a[v];
      away[p] += up[v] * open[v];
    }
  }
  const answer = new Float64Array(n + 1);
  for (const v of order) answer[v] = a[v] + b[v] * answer[parent[v]];
  return Array.from(answer.subarray(1));
}

const n = data[0];
const k = data[1];
const huts = data.slice(2, 2 + k);
const trails = [];
for (let i = 2 + k; i < data.length; i += 4) trails.push(data.slice(i, i + 4));
console.log(wanderTimes(n, huts, trails).map((x) => x.toFixed(9)).join(" "));
