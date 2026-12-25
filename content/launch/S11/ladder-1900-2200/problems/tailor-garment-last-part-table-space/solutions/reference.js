const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestLastPart(n, w, g, edges) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of edges) {
    near[a].push(b);
    near[b].push(a);
  }
  const parent = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const v = order[i];
    for (const u of near[v]) {
      if (u !== parent[v]) {
        parent[u] = v;
        order.push(u);
      }
    }
  }
  const inc = Array.from({ length: n + 1 }, () => []);
  const byGap = (x, y) => x[0] - y[0];
  for (let i = n - 1; i > 0; i--) {
    const v = order[i];
    let held = 0, top = 0;
    for (const [, peak, keep] of inc[v].sort(byGap)) {
      top = Math.max(top, held + peak);
      held += keep;
    }
    top = Math.max(top, held + w[v - 1]);
    inc[parent[v]].push([g[v - 1] - top, top, g[v - 1], v]);
  }
  let best = Infinity, part = 0;
  for (const v of order) {
    const items = inc[v].sort(byGap);
    const k = items.length;
    const before = [0], after = new Array(k + 1).fill(0), starts = [];
    let held = 0;
    for (const [, peak, keep] of items) {
      starts.push(held + peak);
      before.push(Math.max(before[before.length - 1], held + peak));
      held += keep;
    }
    for (let i = k - 1; i >= 0; i--) after[i] = Math.max(after[i + 1], starts[i]);
    const whole = Math.max(before[k], held + w[v - 1]);
    if (whole < best || (whole === best && v < part)) {
      best = whole;
      part = v;
    }
    for (let i = 0; i < k; i++) {
      const [, , keep, child] = items[i];
      if (child === parent[v]) continue;
      const value = Math.max(before[i], after[i + 1] - keep, held - keep + w[v - 1]);
      inc[child].push([g[v - 1] - value, value, g[v - 1], v]);
    }
  }
  return [best, part];
}

const n = data[0];
const w = [], g = [], edges = [];
for (let i = 0; i < n; i++) {
  w.push(data[1 + 2 * i]);
  g.push(data[2 + 2 * i]);
}
for (let i = 2 * n + 1; i < data.length; i += 2) edges.push([data[i], data[i + 1]]);
console.log(bestLastPart(n, w, g, edges).join(" "));
