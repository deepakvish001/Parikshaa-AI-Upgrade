const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function vetChoices(n, u, v) {
  const m = u.length;
  const head = new Int32Array(n + 1).fill(-1);
  const came = new Int32Array(n + 1).fill(-1);
  const verts = new Int32Array(n + 1).fill(1);
  const edges = new Int32Array(n + 1);
  const tin = new Int32Array(n + 1);
  const low = new Int32Array(n + 1);
  const rootOf = new Int32Array(n + 1);
  const stack = new Int32Array(n + 1);
  const nxt = new Int32Array(2 * m);
  const to = new Int32Array(2 * m);
  for (let i = 0; i < m; i++) {
    const ends = [u[i], v[i]];
    for (let k = 0; k < 2; k++) {
      const e = 2 * i + k;
      to[e] = ends[1 - k];
      nxt[e] = head[ends[k]];
      head[ends[k]] = e;
      edges[ends[k]]++;
    }
  }
  let clock = 0;
  for (let root = 1; root <= n; root++) {
    if (tin[root]) continue;
    tin[root] = low[root] = ++clock;
    rootOf[root] = root;
    let top = 0;
    stack[top++] = root;
    while (top > 0) {
      const x = stack[top - 1];
      const e = head[x];
      if (e >= 0) {
        head[x] = nxt[e];
        const y = to[e];
        if ((e ^ 1) === came[x]) continue;
        if (tin[y]) {
          low[x] = Math.min(low[x], tin[y]);
        } else {
          tin[y] = low[y] = ++clock;
          came[y] = e;
          rootOf[y] = root;
          stack[top++] = y;
        }
        continue;
      }
      top--;
      if (top > 0) {
        const p = stack[top - 1];
        low[p] = Math.min(low[p], low[x]);
        verts[p] += verts[x];
        edges[p] += edges[x];
      }
    }
  }
  const ans = [];
  for (let i = 0; i < m; i++) {
    const a = u[i];
    const b = v[i];
    let first = 1;
    let second = 1;
    const root = rootOf[a];
    const totalV = verts[root];
    const totalE = edges[root] / 2;
    let child = 0;
    if (came[b] >= 0 && came[b] >> 1 === i) child = b;
    else if (came[a] >= 0 && came[a] >> 1 === i) child = a;
    if (child && totalE >= totalV) {
      const parent = a + b - child;
      if (low[child] > tin[parent]) {
        const insideV = verts[child];
        const insideE = (edges[child] - 1) / 2;
        const giveParent = insideE < insideV ? 0 : 1;
        const giveChild = totalE - insideE - 1 < totalV - insideV ? 0 : 1;
        first = child === a ? giveChild : giveParent;
        second = child === a ? giveParent : giveChild;
      }
    }
    ans.push(`${first}${second}`);
  }
  return ans;
}

const n = data[0];
const m = data[1];
const u = [];
const v = [];
for (let i = 0; i < m; i++) {
  u.push(data[2 + 2 * i]);
  v.push(data[3 + 2 * i]);
}
console.log(vetChoices(n, u, v).join("\n"));
