const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[v] is the parent of point v (v >= 2); ops[k] is [t, v]. Return the type 2 answers.
function openSwitches(n, parent, ops) {
  const size = new Int32Array(n + 1).fill(1);
  const start = new Int32Array(n + 1);
  const slot = new Int32Array(n + 1);
  for (let v = n; v >= 2; v--) size[parent[v]] += size[v];
  start[1] = 1;
  slot[1] = 2;
  for (let v = 2; v <= n; v++) {
    const p = parent[v];
    start[v] = slot[p];
    slot[p] += size[v];
    slot[v] = start[v] + 1;
  }
  const tree = new Int32Array(n + 2);
  const state = new Int32Array(n + 1);
  const out = [];
  for (const [t, v] of ops) {
    if (t === 1) {
      state[v] ^= 1;
      const change = state[v] ? 1 : -1;
      for (let at = start[v]; at <= n; at += at & -at) tree[at] += change;
      for (let at = start[v] + size[v]; at <= n; at += at & -at) tree[at] -= change;
    } else {
      let total = 0;
      for (let at = start[v]; at > 0; at -= at & -at) total += tree[at];
      out.push(total);
    }
  }
  return out;
}

const n = d[0];
const q = d[1];
const parent = [0, 0, ...d.slice(2, n + 1)];
const ops = [];
for (let k = 0; k < q; k++) ops.push(d.slice(n + 1 + 2 * k, n + 3 + 2 * k));
console.log(openSwitches(n, parent, ops).join("\n"));
