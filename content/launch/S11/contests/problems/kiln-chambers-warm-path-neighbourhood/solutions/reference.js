const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] is p_i for i >= 2; ops[k] is [1, u, v, x] or [2, w]. Return the answers.
function feltHeat(n, parent, ops) {
  const size = new Array(n + 1).fill(1);
  const heavy = new Array(n + 1).fill(0);
  const depth = new Array(n + 1).fill(0);
  const head = new Array(n + 1).fill(0);
  const pos = new Array(n + 1).fill(0);
  for (let i = n; i > 1; i--) {
    const p = parent[i];
    size[p] += size[i];
    if (!heavy[p] || size[i] > size[heavy[p]]) heavy[p] = i;
  }
  let used = 0;
  for (let i = 1; i <= n; i++) {
    if (i > 1) {
      depth[i] = depth[parent[i]] + 1;
      if (heavy[parent[i]] === i) continue;
    }
    for (let v = i; v; v = heavy[v]) {
      head[v] = i;
      pos[v] = ++used;
    }
  }
  const tree = new Array(n + 2).fill(0);
  const light = new Array(n + 1).fill(0);
  const push = (i, d) => {
    for (; i <= n; i += i & -i) tree[i] += d;
  };
  const add = (left, right, x) => {
    push(left, x);
    push(right + 1, -x);
  };
  const at = (i) => {
    let total = 0;
    for (; i > 0; i &= i - 1) total += tree[i];
    return total;
  };
  const answers = [];
  for (const op of ops) {
    if (op[0] === 1) {
      let [, u, v, x] = op;
      while (head[u] !== head[v]) {
        if (depth[head[u]] < depth[head[v]]) [u, v] = [v, u];
        const top = head[u];
        add(pos[top], pos[u], x);
        light[parent[top]] += x;
        u = parent[top];
      }
      if (pos[u] > pos[v]) [u, v] = [v, u];
      add(pos[u], pos[v], x);
      if (u === head[u] && u > 1) light[parent[u]] += x;
    } else {
      const w = op[1];
      let total = at(pos[w]) + light[w];
      if (w > 1) total += at(pos[parent[w]]);
      if (heavy[w]) total += at(pos[heavy[w]]);
      answers.push(total);
    }
  }
  return answers;
}

const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
const ops = [];
let at = n + 1;
for (let k = 0; k < q; k++) {
  const width = data[at] === 1 ? 4 : 2;
  ops.push(data.slice(at, at + width));
  at += width;
}
console.log(feltHeat(n, parent, ops).join("\n"));
