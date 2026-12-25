const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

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

// notes and asks hold [a, x, b, y] with x and y "I" or "O". Return a string of Y and N.
function whichWishesWork(n, notes, asks) {
  const tail = [];
  const head = [];
  for (const [a, x, b, y] of notes) {
    const p = 2 * a - 2 + (x === "O");
    const r = 2 * b - 2 + (y === "O");
    tail.push(p ^ 1, r ^ 1);
    head.push(r, p);
  }
  const comp = components(2 * n, tail.length, tail, head);
  for (let i = 0; i < n; i++) if (comp[2 * i] === comp[2 * i + 1]) return "N".repeat(asks.length);
  let parts = 0;
  for (const c of comp) parts = Math.max(parts, c + 1);
  const words = (parts + 31) >> 5;
  const after = Array.from({ length: parts }, () => []);
  for (let e = 0; e < tail.length; e++) after[comp[tail[e]]].push(comp[head[e]]);
  const reach = new Uint32Array(parts * words);
  for (let c = 0; c < parts; c++) {
    reach[c * words + (c >> 5)] |= 1 << (c & 31);
    for (const d of after[c]) for (let w = 0; w < words; w++) reach[c * words + w] |= reach[d * words + w];
  }
  const forces = (u, v) => (reach[comp[u] * words + (comp[v] >> 5)] >>> (comp[v] & 31)) & 1;
  let answers = "";
  for (const [a, x, b, y] of asks) {
    const p = 2 * a - 2 + (x === "O");
    const r = 2 * b - 2 + (y === "O");
    answers += forces(p, p ^ 1) || forces(r, r ^ 1) || forces(p, r ^ 1) ? "N" : "Y";
  }
  return answers;
}

const n = Number(data[0]);
const m = Number(data[1]);
const q = Number(data[2]);
const rows = [];
for (let i = 3; i < 3 + 4 * (m + q); i += 4) rows.push([Number(data[i]), data[i + 1], Number(data[i + 2]), data[i + 3]]);
console.log(whichWishesWork(n, rows.slice(0, m), rows.slice(m)));
