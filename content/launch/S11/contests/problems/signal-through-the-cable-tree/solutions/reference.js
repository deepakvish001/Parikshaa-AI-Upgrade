const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const join = (a, b) => [a[0] + b[0], Math.min(a[1], a[0] + b[1]), Math.max(a[2], a[0] + b[2]), Math.max(a[3], b[3], a[2] - a[0] - b[1])];
const leaf = (x) => [x, Math.min(0, x), Math.max(0, x), Math.max(0, -x)];

// Each query is [1, i, w] or [2, u, v, s]. Return the answers of type 2.
function sendSignals(n, C, parent, w, queries) {
  const depth = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1);
  const heavy = new Int32Array(n + 1), head = new Int32Array(n + 1), pos = new Int32Array(n + 1);
  for (let i = 2; i <= n; i++) depth[i] = depth[parent[i]] + 1;
  for (let i = n; i > 1; i--) {
    const p = parent[i];
    size[p] += size[i];
    if (heavy[p] === 0 || size[i] > size[heavy[p]]) heavy[p] = i;
  }
  let at = 0;
  for (let i = 1; i <= n; i++) {
    if (i !== 1 && heavy[parent[i]] === i) continue;
    for (let v = i; v; v = heavy[v]) {
      head[v] = i;
      pos[v] = at++;
    }
  }
  let P = 1;
  while (P < n) P *= 2;
  const fwd = new Array(2 * P).fill([0, 0, 0, 0]), back = new Array(2 * P).fill([0, 0, 0, 0]);
  const pull = (k) => {
    fwd[k] = join(fwd[2 * k], fwd[2 * k + 1]);
    back[k] = join(back[2 * k + 1], back[2 * k]);
  };
  for (let i = 2; i <= n; i++) fwd[P + pos[i]] = back[P + pos[i]] = leaf(w[i]);
  for (let k = P - 1; k > 0; k--) pull(k);
  const pieces = (l, r) => {
    const left = [], right = [];
    for (l += P, r += P + 1; l < r; l >>= 1, r >>= 1) {
      if (l & 1) left.push(l++);
      if (r & 1) right.push(--r);
    }
    return left.concat(right.reverse());
  };
  const answers = [];
  for (const query of queries) {
    if (query[0] === 1) {
      let k = P + pos[query[1]];
      fwd[k] = back[k] = leaf(query[2]);
      for (k >>= 1; k; k >>= 1) pull(k);
      continue;
    }
    let [, u, v, x] = query;
    const apply = (t) => {
      if (x < 0) return;
      if (x + t[1] < 0 || t[3] > C) x = -1;
      else x = Math.min(x + t[0], C + t[0] - t[2]);
    };
    const upward = (l, r) => {
      const ks = pieces(l, r);
      for (let j = ks.length - 1; j >= 0; j--) apply(back[ks[j]]);
    };
    const later = [];
    while (head[u] !== head[v]) {
      if (depth[head[u]] >= depth[head[v]]) {
        upward(pos[head[u]], pos[u]);
        u = parent[head[u]];
      } else {
        later.push([pos[head[v]], pos[v]]);
        v = parent[head[v]];
      }
    }
    if (pos[u] > pos[v]) upward(pos[v] + 1, pos[u]);
    else if (pos[v] > pos[u]) later.push([pos[u] + 1, pos[v]]);
    for (let j = later.length - 1; j >= 0; j--)
      for (const k of pieces(later[j][0], later[j][1])) apply(fwd[k]);
    answers.push(x);
  }
  return answers;
}

let at = 0;
const next = () => data[at++];
const n = next(), q = next(), C = next();
const parent = [0, 0];
const w = [0, 0];
for (let i = 2; i <= n; i++) parent.push(next());
for (let i = 2; i <= n; i++) w.push(next());
const queries = [];
for (let t = 0; t < q; t++) {
  const kind = next();
  queries.push(kind === 1 ? [1, next(), next()] : [2, next(), next(), next()]);
}
console.log(sendSignals(n, C, parent, w, queries).join("\n"));
