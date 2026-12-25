const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function smallestReach(n, a, u, v, s, need) {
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
  const far = new Int32Array(n + 1);
  const todo = [1];
  while (todo.length) {
    const c = centreOf(walk(todo.pop(), 0));
    gone[c] = 1;
    far[c] = 0;
    const whole = [a[c]];
    const mine = [[c, null, 0]];
    for (const [b, first] of adj[c]) {
      if (gone[b]) continue;
      pe[b] = first;
      const branch = walk(b, c);
      const own = [0];
      for (const y of branch) {
        const d = (far[y] = far[up[y]] + 1);
        if (d === own.length) own.push(0);
        if (d === whole.length) whole.push(0);
        own[d] += a[y];
        whole[d] += a[y];
      }
      for (let i = 1; i < own.length; i++) own[i] += own[i - 1];
      for (const y of branch) mine.push([y, own, far[y]]);
      todo.push(b);
    }
    for (let i = 1; i < whole.length; i++) whole[i] += whole[i - 1];
    for (const [y, own, d] of mine) above[y].push([whole, own, d]);
  }
  const answers = [];
  for (let k = 0; k < s.length; k++) {
    let low = 0;
    let high = n;
    while (low < high) {
      const mid = (low + high) >> 1;
      let water = 0;
      for (const [whole, own, d] of above[s[k]]) {
        const rest = mid - d;
        if (rest < 0) continue;
        water += whole[Math.min(rest, whole.length - 1)];
        if (own) water -= own[Math.min(rest, own.length - 1)];
      }
      if (water >= need[k]) high = mid;
      else low = mid + 1;
    }
    answers.push(low < n ? low : -1);
  }
  return answers;
}

const n = data[0];
const q = data[1];
const a = [0, ...data.slice(2, n + 2)];
const u = [];
const v = [];
const s = [];
const need = [];
for (let i = 0; i < n - 1; i++) {
  u.push(data[n + 2 + 2 * i]);
  v.push(data[n + 3 + 2 * i]);
}
for (let k = 0; k < q; k++) {
  s.push(data[3 * n + 2 * k]);
  need.push(data[3 * n + 2 * k + 1]);
}
console.log(smallestReach(n, a, u, v, s, need).join("\n"));
