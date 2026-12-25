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

// choices[i] = [u, v] of actor i + 1; clashes holds [c, d]. Return the pagdi of every actor, or [].
function pickPagdis(n, k, choices, clashes) {
  const tail = [];
  const head = [];
  const implies = (p, q) => {
    tail.push(p, q ^ 1);
    head.push(q, p ^ 1);
  };
  const last = new Int32Array(k + 1).fill(-1);
  let fresh = n;
  for (let i = 0; i < n; i++) {
    for (let side = 0; side < 2; side++) {
      const take = 2 * i + side;
      const c = choices[i][side];
      const seen = 2 * fresh++;
      implies(take, seen);
      if (last[c] >= 0) {
        implies(last[c], seen);
        implies(last[c], take ^ 1);
      }
      last[c] = seen;
    }
  }
  for (const [c, d] of clashes) if (last[c] >= 0 && last[d] >= 0) implies(last[c], last[d] ^ 1);
  const comp = components(2 * fresh, tail.length, tail, head);
  for (let v = 0; v < fresh; v++) if (comp[2 * v] === comp[2 * v + 1]) return [];
  return choices.map((pair, i) => (comp[2 * i] < comp[2 * i + 1] ? pair[0] : pair[1]));
}

const n = data[0];
const k = data[1];
const r = data[2];
const choices = [];
for (let i = 0; i < n; i++) choices.push([data[3 + 2 * i], data[4 + 2 * i]]);
const clashes = [];
for (let i = 0; i < r; i++) clashes.push([data[3 + 2 * n + 2 * i], data[4 + 2 * n + 2 * i]]);
const picked = pickPagdis(n, k, choices, clashes);
console.log(picked.length ? picked.join(" ") : "NO");
