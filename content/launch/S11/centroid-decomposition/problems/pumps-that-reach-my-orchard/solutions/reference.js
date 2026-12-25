const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function reachingPumps(n, u, v, type, x, r) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let e = 0; e < n - 1; e++) {
    adj[u[e]].push([v[e], e]);
    adj[v[e]].push([u[e], e]);
  }
  const gone = new Uint8Array(n + 1);
  const up = new Int32Array(n + 1);
  const pe = new Int32Array(n + 1);
  const size = new Int32Array(n + 1);
  function walk(root, parent) {
    up[root] = parent;
    const part = [root];
    for (let i = 0; i < part.length; i++) {
      const x = part[i];
      for (const [y, e] of adj[x])
        if (y !== up[x] && !gone[y]) {
          up[y] = x;
          pe[y] = e;
          part.push(y);
        }
    }
    return part;
  }
  function centreOf(part) {
    for (const x of part) size[x] = 1;
    for (let i = part.length - 1; i >= 0; i--) {
      const x = part[i];
      if (2 * size[x] >= part.length) return x;
      size[up[x]] += size[x];
    }
    return part[0];
  }
  const above = Array.from({ length: n + 1 }, () => []);
  const trees = [new Int32Array(1)];
  const far = new Int32Array(n + 1);
  const todo = [1];
  while (todo.length) {
    const part = walk(todo.pop(), 0);
    const c = centreOf(part);
    gone[c] = 1;
    const whole = trees.length;
    trees.push(new Int32Array(part.length + 1));
    above[c].push([whole, 0, 0]);
    for (const [b, first] of adj[c]) {
      if (gone[b]) continue;
      pe[b] = first;
      far[c] = 0;
      const branch = walk(b, c);
      const own = trees.length;
      trees.push(new Int32Array(branch.length + 2));
      for (const y of branch) {
        far[y] = far[up[y]] + 1;
        above[y].push([whole, own, far[y]]);
      }
      todo.push(b);
    }
  }
  function put(at, reach, sign) {
    for (const [whole, own, d] of above[at]) {
      const extra = reach - d;
      if (extra < 0) continue;
      for (const g of [whole, own]) {
        if (!g) continue;
        const tree = trees[g];
        const top = tree.length - 1;
        for (let i = top - Math.min(extra, top - 1); i <= top; i += i & -i) tree[i] += sign;
      }
    }
  }
  function covering(g, d) {
    const tree = trees[g];
    let total = 0;
    for (let i = tree.length - 1 - d; i > 0; i &= i - 1) total += tree[i];
    return total;
  }
  const now = new Int32Array(n + 1).fill(-1);
  const answers = [];
  for (let j = 0; j < type.length; j++) {
    const at = x[j];
    const kind = type[j];
    if (kind === 3) {
      let total = 0;
      for (const [whole, own, d] of above[at]) {
        total += covering(whole, d);
        if (own) total -= covering(own, d);
      }
      answers.push(total);
    } else {
      if (now[at] >= 0) put(at, now[at], -1);
      now[at] = kind === 1 ? r[j] : -1;
      if (now[at] >= 0) put(at, now[at], 1);
    }
  }
  return answers;
}

const n = data[0];
const q = data[1];
const u = [];
const v = [];
const type = [];
const x = [];
const r = [];
for (let i = 0; i < n - 1; i++) {
  u.push(data[2 + 2 * i]);
  v.push(data[3 + 2 * i]);
}
let at = 2 * n;
for (let j = 0; j < q; j++) {
  type.push(data[at]);
  x.push(data[at + 1]);
  r.push(data[at] === 1 ? data[at + 2] : 0);
  at += data[at] === 1 ? 3 : 2;
}
console.log(reachingPumps(n, u, v, type, x, r).join("\n"));
