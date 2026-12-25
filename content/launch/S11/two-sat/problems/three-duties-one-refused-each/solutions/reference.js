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

// rules holds [a, b, k] with people numbered from 1. Return the duties, or "" if there is no plan.
function dutyPlan(n, blocked, rules) {
  const mine = [];
  for (const c of blocked) mine.push(c === "L" ? "SC" : c === "S" ? "LC" : "LS");
  const tail = [];
  const head = [];
  const implies = (u, v) => {
    tail.push(u);
    head.push(v);
  };
  for (const [a1, b1, same] of rules) {
    const a = a1 - 1;
    const b = b1 - 1;
    for (const duty of "LSC") {
      const x = mine[a][0] === duty ? 2 * a : mine[a][1] === duty ? 2 * a + 1 : -1;
      const y = mine[b][0] === duty ? 2 * b : mine[b][1] === duty ? 2 * b + 1 : -1;
      if (same === 1) {
        for (const [p, q] of [[x, y], [y, x]]) {
          if (p >= 0 && q >= 0) {
            implies(p, q);
            implies(q ^ 1, p ^ 1);
          } else if (p >= 0) {
            implies(p, p ^ 1);
          }
        }
      } else if (x >= 0 && y >= 0) {
        implies(x, y ^ 1);
        implies(y, x ^ 1);
      }
    }
  }
  const comp = components(2 * n, tail.length, tail, head);
  const plan = [];
  for (let i = 0; i < n; i++) {
    if (comp[2 * i] === comp[2 * i + 1]) return "";
    plan.push(mine[i][comp[2 * i] < comp[2 * i + 1] ? 0 : 1]);
  }
  return plan.join("");
}

const n = Number(data[0]);
const m = Number(data[1]);
const rules = [];
for (let i = 0; i < m; i++) rules.push([Number(data[3 + 3 * i]), Number(data[4 + 3 * i]), Number(data[5 + 3 * i])]);
console.log(dutyPlan(n, data[2], rules) || "NO");
