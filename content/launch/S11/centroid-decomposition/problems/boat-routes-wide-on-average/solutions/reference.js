const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// u[i], v[i], w[i] is stretch i. Return the number of comfortable pairs.
function wideRoutes(n, T, u, v, w) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i + 1 < n; i++) {
    near[u[i]].push([v[i], w[i] - T]);
    near[v[i]].push([u[i], w[i] - T]);
  }
  const removed = new Uint8Array(n + 1);
  const parent = new Int32Array(n + 1);
  const size = new Int32Array(n + 1);
  const pairsOf = (list) => {
    const s = Float64Array.from(list).sort();
    let found = 0;
    for (let i = 0, j = s.length - 1; i < j;) {
      if (s[i] + s[j] >= 0) { found += j - i; j--; }
      else i++;
    }
    return found;
  };
  let total = 0;
  const todo = [1];
  while (todo.length) {
    const root = todo.pop();
    parent[root] = 0;
    const order = [root];
    for (let k = 0; k < order.length; k++) {
      const x = order[k];
      for (const [y] of near[x]) if (y !== parent[x] && !removed[y]) { parent[y] = x; order.push(y); }
    }
    const whole = order.length;
    for (const x of order) size[x] = 1;
    let centre = 0;
    for (let k = whole - 1; k >= 0; k--) {
      const x = order[k];
      let heavy = whole - size[x];
      for (const [y] of near[x]) if (y !== parent[x] && !removed[y]) heavy = Math.max(heavy, size[y]);
      if (heavy * 2 <= whole) { centre = x; break; }
      size[parent[x]] += size[x];
    }
    removed[centre] = 1;
    const every = [0];
    let same = 0;
    for (const [first, step] of near[centre]) {
      if (removed[first]) continue;
      const branch = [];
      const stack = [[first, centre, step]];
      while (stack.length) {
        const [x, came, value] = stack.pop();
        branch.push(value);
        every.push(value);
        for (const [y, d] of near[x]) if (y !== came && !removed[y]) stack.push([y, x, value + d]);
      }
      same += pairsOf(branch);
      todo.push(first);
    }
    total += pairsOf(every) - same;
  }
  return total;
}

const n = data[0];
const u = [];
const v = [];
const w = [];
for (let i = 2; i < data.length; i += 3) {
  u.push(data[i]);
  v.push(data[i + 1]);
  w.push(data[i + 2]);
}
console.log(String(wideRoutes(n, data[1], u, v, w)));
