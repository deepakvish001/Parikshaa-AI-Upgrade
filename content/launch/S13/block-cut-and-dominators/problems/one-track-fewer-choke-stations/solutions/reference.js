const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const next = () => data[at++];

// depth-first walk without recursion
function walk(n, a, b, root) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < a.length; i++) {
    near[a[i]].push(b[i]);
    near[b[i]].push(a[i]);
  }
  const up = new Int32Array(n + 1), tin = new Int32Array(n + 1), pos = new Int32Array(n + 1);
  const order = [root], stack = [root];
  tin[root] = 1;
  while (stack.length) {
    const v = stack[stack.length - 1];
    if (pos[v] === near[v].length) {
      stack.pop();
      continue;
    }
    const x = near[v][pos[v]++];
    if (tin[x]) continue;
    order.push(x);
    tin[x] = order.length;
    up[x] = v;
    stack.push(x);
  }
  const low = tin.slice();
  for (let i = n - 1; i >= 0; i--) {
    const v = order[i];
    for (const x of near[v]) if (tin[x] < low[v]) low[v] = tin[x];
    if (up[v] && low[v] < low[up[v]]) low[up[v]] = low[v];
  }
  return { order, up, tin, low };
}

// w[1..n] are the loads, track i joins a[i] and b[i]. Return the smallest risk.
function leastRisk(n, w, a, b) {
  const { order, up, tin, low } = walk(n, a, b, 1);
  const block = new Int32Array(n + 1), parts = new Int32Array(n + 1).fill(1);
  parts[1] = 0;
  for (let i = 1; i < n; i++) {
    const v = order[i], p = up[v];
    if (low[v] >= tin[p]) {
      block[v] = v;
      parts[p]++;
    } else {
      block[v] = block[p];
    }
  }
  let total = 0, best = 0;
  for (let v = 1; v <= n; v++) if (parts[v] >= 2) total += w[v];
  const first = new Float64Array(n + 1), second = new Float64Array(n + 1), inside = new Float64Array(n + 1);
  for (let i = n - 1; i >= 0; i--) {
    const v = order[i], c = block[v], p = up[v];
    const healed = parts[v] === 2 ? w[v] : 0;
    best = Math.max(best, healed + first[v] + second[v]);
    if (i === 0) break;
    const arm = healed + first[v];
    best = Math.max(best, inside[c] + arm);
    inside[c] = Math.max(inside[c], arm);
    if (c === v) {
      if (inside[c] > first[p]) {
        second[p] = first[p];
        first[p] = inside[c];
      } else {
        second[p] = Math.max(second[p], inside[c]);
      }
    }
  }
  return total - best;
}

const n = next(), m = next();
const w = [0], a = [], b = [];
for (let i = 0; i < n; i++) w.push(next());
for (let i = 0; i < m; i++) {
  a.push(next());
  b.push(next());
}
console.log(leastRisk(n, w, a, b));
