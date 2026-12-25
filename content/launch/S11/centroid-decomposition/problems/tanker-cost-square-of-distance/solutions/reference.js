const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fillingCosts(n, u, v, type, x) {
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
  const cnt = new Array(2 * n + 1).fill(0);
  const one = new Array(2 * n + 1).fill(0);
  const two = new Array(2 * n + 1).fill(0);
  const far = new Int32Array(n + 1);
  let groups = 0;
  const todo = [1];
  while (todo.length) {
    const c = centreOf(walk(todo.pop(), 0));
    gone[c] = 1;
    const whole = ++groups;
    above[c].push([whole, 0, 0]);
    for (const [b, first] of adj[c]) {
      if (gone[b]) continue;
      pe[b] = first;
      far[c] = 0;
      ++groups;
      for (const y of walk(b, c)) {
        far[y] = far[up[y]] + 1;
        above[y].push([whole, groups, far[y]]);
      }
      todo.push(b);
    }
  }
  const open = new Uint8Array(n + 1);
  const answers = [];
  for (let j = 0; j < type.length; j++) {
    const at = x[j];
    if (type[j] === 1) {
      open[at] ^= 1;
      const sign = open[at] ? 1 : -1;
      for (const [whole, branch, d] of above[at])
        for (const g of [whole, branch]) {
          cnt[g] += sign;
          one[g] += sign * d;
          two[g] += sign * d * d;
        }
    } else {
      let total = 0;
      for (const [whole, branch, d] of above[at]) {
        let c0 = cnt[whole];
        let c1 = one[whole];
        let c2 = two[whole];
        if (branch) {
          c0 -= cnt[branch];
          c1 -= one[branch];
          c2 -= two[branch];
        }
        total += c0 * d * d + 2 * d * c1 + c2;
      }
      answers.push(total);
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
for (let i = 0; i < n - 1; i++) {
  u.push(data[2 + 2 * i]);
  v.push(data[3 + 2 * i]);
}
for (let j = 0; j < q; j++) {
  type.push(data[2 * n + 2 * j]);
  x.push(data[2 * n + 2 * j + 1]);
}
console.log(fillingCosts(n, u, v, type, x).join("\n"));
