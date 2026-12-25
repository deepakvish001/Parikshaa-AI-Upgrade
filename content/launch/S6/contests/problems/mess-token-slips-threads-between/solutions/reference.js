const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// order is the tokens as they arrive. Return one answer per pair (a[j], b[j]).
function threadSteps(n, order, a, b) {
  const place = new Int32Array(1000001).fill(-1);
  for (let i = 0; i < n; i++) place[order[i]] = i;
  const before = new Int32Array(n).fill(-1);
  const after = new Int32Array(n).fill(-1);
  let last = -1;
  for (let token = 1; token <= 1000000; token++) {
    const i = place[token];
    if (i < 0) continue;
    before[i] = last;
    if (last >= 0) after[last] = i;
    last = i;
  }
  const up = [];
  for (let level = 0; level < 16; level++) up.push(new Int32Array(n));
  for (let i = n - 1; i > 0; i--) {
    const low = before[i];
    const high = after[i];
    up[0][i] = Math.max(low, high);
    if (low >= 0) after[low] = high;
    if (high >= 0) before[high] = low;
  }
  const depth = new Int32Array(n);
  for (let i = 1; i < n; i++) depth[i] = depth[up[0][i]] + 1;
  for (let level = 1; level < 16; level++)
    for (let i = 0; i < n; i++) up[level][i] = up[level - 1][up[level - 1][i]];
  const result = [];
  for (let j = 0; j < a.length; j++) {
    let u = place[a[j]];
    let v = place[b[j]];
    const total = depth[u] + depth[v];
    if (depth[u] < depth[v]) [u, v] = [v, u];
    const gap = depth[u] - depth[v];
    for (let level = 0; level < 16; level++) if ((gap >> level) & 1) u = up[level][u];
    if (u !== v) {
      for (let level = 15; level >= 0; level--)
        if (up[level][u] !== up[level][v]) {
          u = up[level][u];
          v = up[level][v];
        }
      u = up[0][u];
    }
    result.push(total - 2 * depth[u]);
  }
  return result;
}

const n = data[0];
const q = data[1];
const order = data.slice(2, 2 + n);
const a = [];
const b = [];
for (let j = 0; j < q; j++) {
  a.push(data[2 + n + 2 * j]);
  b.push(data[3 + n + 2 * j]);
}
console.log(threadSteps(n, order, a, b).join("\n"));
