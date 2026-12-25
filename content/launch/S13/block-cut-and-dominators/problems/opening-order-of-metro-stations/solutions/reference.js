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

// track i joins a[i] and b[i]. Return the order, or an empty array if there is none.
function openingOrder(n, s, t, a, b) {
  const { order, up, low } = walk(n, [s, ...a], [t, ...b], s); // one extra track, taken first
  const after = new Int32Array(n + 1), before = new Int32Array(n + 1), early = new Uint8Array(n + 1);
  after[0] = s;
  after[s] = t;
  before[t] = s;
  early[s] = 1;
  for (let i = 2; i < n; i++) {
    const v = order[i], p = up[v];
    const goesBefore = early[order[low[v] - 1]] === 1;
    const left = goesBefore ? before[p] : p;
    const right = after[left];
    after[left] = v;
    before[v] = left;
    after[v] = right;
    before[right] = v;
    early[p] = goesBefore ? 0 : 1;
  }
  const route = [], day = new Int32Array(n + 1);
  for (let v = after[0]; v; v = after[v]) {
    route.push(v);
    day[v] = route.length;
  }
  if (route[0] !== s || route[n - 1] !== t) return [];
  const hasEarlier = new Uint8Array(n + 1), hasLater = new Uint8Array(n + 1);
  for (let i = 0; i < a.length; i++) {
    const forward = day[a[i]] < day[b[i]];
    hasLater[forward ? a[i] : b[i]] = 1;
    hasEarlier[forward ? b[i] : a[i]] = 1;
  }
  return route.every((v) => (v === s || hasEarlier[v]) && (v === t || hasLater[v])) ? route : [];
}

const n = next(), m = next(), s = next(), t = next();
const a = [], b = [];
for (let i = 0; i < m; i++) {
  a.push(next());
  b.push(next());
}
const route = openingOrder(n, s, t, a, b);
console.log(route.length ? route.join(" ") : "-1");
