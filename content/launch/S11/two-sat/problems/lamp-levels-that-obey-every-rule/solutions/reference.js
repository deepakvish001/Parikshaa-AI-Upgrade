const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Component number of every node; a component is numbered after all the ones it reaches.
function components(nodes, m, tail, head) {
  const start = new Int32Array(nodes + 1);
  const to = new Int32Array(m);
  for (let e = 0; e < m; e++) start[tail[e] + 1]++;
  for (let u = 0; u < nodes; u++) start[u + 1] += start[u];
  const edge = start.slice();
  for (let e = 0; e < m; e++) to[edge[tail[e]]++] = head[e];
  edge.set(start);
  const seen = new Int32Array(nodes);
  const low = new Int32Array(nodes);
  const comp = new Int32Array(nodes).fill(-1);
  const held = new Int32Array(nodes);
  const work = new Int32Array(nodes);
  let timer = 0;
  let parts = 0;
  let kept = 0;
  for (let root = 0; root < nodes; root++) {
    if (seen[root]) continue;
    let depth = 0;
    work[depth++] = root;
    while (depth > 0) {
      const u = work[depth - 1];
      if (!seen[u]) {
        seen[u] = low[u] = ++timer;
        held[kept++] = u;
      }
      if (edge[u] < start[u + 1]) {
        const v = to[edge[u]++];
        if (!seen[v]) work[depth++] = v;
        else if (comp[v] < 0 && seen[v] < low[u]) low[u] = seen[v];
        continue;
      }
      depth--;
      if (depth > 0 && low[u] < low[work[depth - 1]]) low[work[depth - 1]] = low[u];
      if (low[u] === seen[u]) {
        let w;
        do {
          w = held[--kept];
          comp[w] = parts;
        } while (w !== u);
        parts++;
      }
    }
  }
  return comp;
}

// rules holds [t, a, b, x, y] with lamps numbered from 1. Return the levels, or [] if there are none.
function lampLevels(n, K, rules) {
  const YES = -1;
  const NO = -2;
  const tail = [];
  const head = [];
  let broken = false;
  const atLeast = (i, v) => (v <= 1 ? YES : v > K ? NO : 2 * (i * (K - 1) + v - 2));
  const neg = (p) => (p < 0 ? -3 - p : p ^ 1);
  const either = (p, q) => {
    if (p === YES || q === YES) return;
    if (p === NO && q === NO) {
      broken = true;
      return;
    }
    if (p === NO) p = q;
    if (q === NO) q = p;
    tail.push(p ^ 1, q ^ 1);
    head.push(q, p);
  };
  for (let i = 0; i < n; i++) for (let v = 2; v < K; v++) either(neg(atLeast(i, v + 1)), atLeast(i, v));
  for (const [t, a1, b1, x, y] of rules) {
    const a = a1 - 1;
    const b = b1 - 1;
    if (t === 4) {
      either(atLeast(a, x), neg(atLeast(b, y + 1)));
      continue;
    }
    for (let v = 1; v <= K; v++) {
      if (t === 1) either(neg(atLeast(a, v)), neg(atLeast(b, x - v + 1)));
      else if (t === 2) either(atLeast(a, v + 1), atLeast(b, x - v));
      else either(neg(atLeast(a, v)), atLeast(b, v - x));
    }
  }
  const comp = components(2 * n * (K - 1), tail.length, tail, head);
  if (broken) return [];
  for (let v = 0; v < comp.length; v += 2) if (comp[v] === comp[v + 1]) return [];
  const levels = [];
  for (let i = 0; i < n; i++) {
    let level = 1;
    for (let v = 2; v <= K; v++) if (comp[atLeast(i, v)] < comp[atLeast(i, v) + 1]) level++;
    levels.push(level);
  }
  return levels;
}

const n = data[0];
const K = data[1];
const m = data[2];
const rules = [];
for (let i = 0; i < m; i++) rules.push(data.slice(3 + 5 * i, 8 + 5 * i));
const levels = lampLevels(n, K, rules);
console.log(levels.length ? levels.join(" ") : "NO");
