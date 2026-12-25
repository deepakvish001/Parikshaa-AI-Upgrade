const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Report j (0-based) is a[j], b[j], d[j]. Return the 1-based numbers of the suspects in order.
function suspects(n, a, b, d) {
  const m = a.length;
  const near = Array.from({ length: n + 1 }, () => []);
  for (let e = 0; e < m; e++) {
    near[a[e]].push(e);
    if (a[e] !== b[e]) near[b[e]].push(e);
  }
  const height = new Array(n + 1).fill(0);
  const depth = new Int32Array(n + 1).fill(-1);
  const above = new Int32Array(n + 1).fill(-1);
  const pointer = new Int32Array(n + 1);
  const isTree = new Uint8Array(m);
  const order = [];
  for (let root = 1; root <= n; root++) {
    if (depth[root] >= 0) continue;
    depth[root] = 0;
    order.push(root);
    const stack = [root];
    while (stack.length) {
      const u = stack[stack.length - 1];
      if (pointer[u] === near[u].length) {
        stack.pop();
        continue;
      }
      const e = near[u][pointer[u]++];
      const v = a[e] + b[e] - u;
      if (depth[v] < 0) {
        depth[v] = depth[u] + 1;
        height[v] = height[u] + (a[e] === u ? d[e] : -d[e]);
        above[v] = e;
        isTree[e] = 1;
        order.push(v);
        stack.push(v);
      }
    }
  }
  const wrong = new Int32Array(n + 1);
  const good = new Int32Array(n + 1);
  const shifts = new Set();
  const bad = [];
  for (let e = 0; e < m; e++) {
    if (isTree[e]) continue;
    const x = a[e];
    const y = b[e];
    const error = d[e] - (height[y] - height[x]);
    const low = depth[x] >= depth[y] ? x : y;
    const high = x + y - low;
    let where = good;
    if (error !== 0) {
      bad.push(e);
      shifts.add(y === low ? error : -error);
      where = wrong;
    }
    where[low]++;
    where[high]--;
  }
  if (!bad.length) return Array.from({ length: m }, (_, e) => e + 1);
  const found = bad.length === 1 ? [bad[0] + 1] : [];
  for (let i = order.length - 1; i >= 0; i--) {
    const v = order[i];
    const e = above[v];
    if (e < 0) continue;
    const parent = a[e] + b[e] - v;
    wrong[parent] += wrong[v];
    good[parent] += good[v];
    if (wrong[v] === bad.length && good[v] === 0 && shifts.size === 1) found.push(e + 1);
  }
  return found.sort((x, y) => x - y);
}

const [n, m] = data;
const a = [];
const b = [];
const d = [];
for (let i = 0; i < m; i++) {
  a.push(data[2 + 3 * i]);
  b.push(data[3 + 3 * i]);
  d.push(data[4 + 3 * i]);
}
const found = suspects(n, a, b, d);
console.log(found.length ? `${found.length}\n${found.join(" ")}` : "0");
