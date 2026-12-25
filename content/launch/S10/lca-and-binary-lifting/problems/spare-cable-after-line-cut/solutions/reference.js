const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// plans holds [x, a, b, u, v, k]. Return one pole (or -1) per plan.
function poleAfter(n, parent, plans) {
  const depth = new Int32Array(n + 1);
  const up = [new Int32Array(n + 1).fill(1)];
  for (let i = 2; i <= n; i++) {
    depth[i] = depth[parent[i]] + 1;
    up[0][i] = parent[i];
  }
  for (let j = 1; j < 16; j++) {
    const jump = up[j - 1];
    up.push(jump.map((p) => jump[p]));
  }
  const climb = (node, steps) => {
    for (let j = 0; j < 16; j++) if ((steps >> j) & 1) node = up[j][node];
    return node;
  };
  const meet = (a, b) => {
    if (depth[a] < depth[b]) [a, b] = [b, a];
    a = climb(a, depth[a] - depth[b]);
    if (a === b) return a;
    for (let j = 15; j >= 0; j--)
      if (up[j][a] !== up[j][b]) {
        a = up[j][a];
        b = up[j][b];
      }
    return up[0][a];
  };
  const below = (node, x) => depth[node] >= depth[x] && climb(node, depth[node] - depth[x]) === x;
  const walk = (s, t, k) => {
    const top = meet(s, t);
    const first = depth[s] - depth[top];
    const length = first + depth[t] - depth[top];
    if (k > length) return -1;
    return k <= first ? climb(s, k) : climb(t, length - k);
  };
  return plans.map(([x, a, b, u, v, k]) => {
    const side = below(u, x);
    if (side === below(v, x)) return walk(u, v, k);
    if (below(a, x) === below(b, x)) return -1;
    const [near, far] = below(a, x) === side ? [a, b] : [b, a];
    const first = depth[u] + depth[near] - 2 * depth[meet(u, near)];
    return k <= first ? walk(u, near, k) : walk(far, v, k - first - 1);
  });
}

const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
const plans = [];
for (let i = 0; i < q; i++) plans.push(data.slice(n + 1 + 6 * i, n + 7 + 6 * i));
console.log(poleAfter(n, parent, plans).join("\n"));
