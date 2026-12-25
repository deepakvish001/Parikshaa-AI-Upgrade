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

// road i joins a[i] and b[i] with camera number c[i]. Return [pairs, sum of codes].
function clearTrips(n, a, b, c) {
  const { order, up, tin, low } = walk(n, a, b, 1);
  const m = a.length;
  const above = new Int32Array(n + 1), code = new Int32Array(n + 1), block = new Int32Array(n + 1);
  const group = new Int32Array(n + 1), spoilt = new Uint8Array(n + 1), size = new Float64Array(n + 1);
  for (let i = 0; i < m; i++) {
    if (up[a[i]] === b[i]) above[a[i]] = c[i];
    else if (up[b[i]] === a[i]) above[b[i]] = c[i];
  }
  for (let i = 1; i < n; i++) {
    const v = order[i], p = up[v];
    code[v] = code[p] ^ above[v];
    block[v] = low[v] >= tin[p] ? v : block[p];
  }
  for (let i = 0; i < m; i++) {
    if (code[a[i]] ^ code[b[i]] ^ c[i]) spoilt[block[tin[a[i]] > tin[b[i]] ? a[i] : b[i]]] = 1;
  }
  group[1] = 1;
  size[1] = 1;
  for (let i = 1; i < n; i++) {
    const v = order[i];
    group[v] = spoilt[block[v]] ? v : group[up[v]];
    size[group[v]]++;
  }
  let pairs = 0, total = 0;
  for (const s of size) pairs += (s * (s - 1)) / 2;
  for (let bit = 0; bit < 20; bit++) {
    const ones = new Float64Array(n + 1);
    for (let v = 1; v <= n; v++) ones[group[v]] += (code[v] >> bit) & 1;
    for (let g = 1; g <= n; g++) total += ones[g] * (size[g] - ones[g]) * 2 ** bit;
  }
  return [pairs, total];
}

const n = next(), m = next();
const a = [], b = [], c = [];
for (let i = 0; i < m; i++) {
  a.push(next());
  b.push(next());
  c.push(next());
}
console.log(clearTrips(n, a, b, c).join(" "));
