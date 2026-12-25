const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function answerDispatcher(n, parent, serial, queries) {
  const sz = new Int32Array(n + 1).fill(1);
  const heavy = new Int32Array(n + 1);
  const head = new Int32Array(n + 1).fill(1);
  const tin = new Int32Array(n + 1).fill(1);
  const slot = new Int32Array(n + 1).fill(2);
  const tree = new Int32Array(n + 1);
  const where = new Int32Array(n + 1);
  for (let v = n; v >= 2; v--) {
    const p = parent[v];
    sz[p] += sz[v];
    if (heavy[p] === 0 || sz[v] > sz[heavy[p]]) heavy[p] = v;
  }
  for (let v = 2; v <= n; v++) {
    const p = parent[v];
    head[v] = heavy[p] === v ? head[p] : v;
    tin[v] = slot[p];
    slot[p] += sz[v];
    slot[v] = tin[v] + 1;
  }
  const value = serial.slice();
  for (let v = 1; v <= n; v++) where[value[v]] = v;
  const mark = (k, delta) => {
    let a = where[k];
    let b = where[k + 1];
    while (head[a] !== head[b]) {
      if (head[a] > head[b]) a = parent[head[a]];
      else b = parent[head[b]];
    }
    for (let i = tin[Math.min(a, b)]; i <= n; i += i & -i) tree[i] += delta;
  };
  const total = (i) => {
    let s = 0;
    for (; i > 0; i &= i - 1) s += tree[i];
    return s;
  };
  for (let k = 1; k < n; k++) mark(k, 1);
  const answer = [];
  for (const [kind, u, v] of queries) {
    if (kind === 2) {
      answer.push(sz[u] - (total(tin[u] + sz[u] - 1) - total(tin[u] - 1)));
      continue;
    }
    const a = value[u];
    const b = value[v];
    const touched = [...new Set([a - 1, a, b - 1, b])].filter((k) => k >= 1 && k < n);
    for (const k of touched) mark(k, -1);
    value[u] = b;
    value[v] = a;
    where[a] = v;
    where[b] = u;
    for (const k of touched) mark(k, 1);
  }
  return answer;
}

const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
const serial = [0, ...data.slice(n + 1, 2 * n + 1)];
const queries = [];
for (let i = 0; i < q; i++) queries.push(data.slice(2 * n + 1 + 3 * i, 2 * n + 4 + 3 * i));
console.log(answerDispatcher(n, parent, serial, queries).join(" "));
