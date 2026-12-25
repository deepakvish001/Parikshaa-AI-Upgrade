const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function consistent(size, head, nxt, to) {
  const seen = new Int32Array(size);
  const low = new Int32Array(size);
  const comp = new Int32Array(size);
  const stack = new Int32Array(size);
  const work = new Int32Array(size);
  let clock = 0;
  let found = 0;
  let top = 0;
  let depth = 0;
  for (let root = 0; root < size; root++) {
    if (seen[root]) continue;
    seen[root] = low[root] = ++clock;
    stack[top++] = root;
    work[depth++] = root;
    while (depth > 0) {
      const u = work[depth - 1];
      if (head[u] >= 0) {
        const v = to[head[u]];
        head[u] = nxt[head[u]];
        if (!seen[v]) {
          seen[v] = low[v] = ++clock;
          stack[top++] = v;
          work[depth++] = v;
        } else if (!comp[v]) low[u] = Math.min(low[u], seen[v]);
        continue;
      }
      depth--;
      if (depth > 0) low[work[depth - 1]] = Math.min(low[work[depth - 1]], low[u]);
      if (low[u] === seen[u]) {
        found++;
        for (;;) {
          const v = stack[--top];
          comp[v] = found;
          if (v === u) break;
        }
      }
    }
  }
  for (let x = 0; x < size; x += 2) if (comp[x] === comp[x + 1]) return false;
  return true;
}
// recipes[2*i] and recipes[2*i+1] are [h, tools] of blacksmith i. Return the hours, or -1.
function shortestDay(n, m, recipes) {
  const users = Array.from({ length: m + 1 }, () => []);
  let total = 0;
  recipes.forEach(([, tools], lit) => {
    for (const t of tools) users[t].push(lit);
    total += tools.length;
  });
  const possible = (limit) => {
    const head = new Int32Array(2 * n + 2 * total).fill(-1);
    const nxt = new Int32Array(2 * n + 6 * total);
    const to = new Int32Array(2 * n + 6 * total);
    let edges = 0;
    const edge = (u, v) => {
      to[edges] = v;
      nxt[edges] = head[u];
      head[u] = edges++;
    };
    let size = 2 * n;
    recipes.forEach(([h], lit) => {
      if (h > limit) edge(lit, lit ^ 1);
    });
    for (const lits of users) {
      if (lits.length < 2) continue;
      let before = lits[0];
      for (let i = 1; i < lits.length; i++) {
        const lit = lits[i];
        const some = size;
        size += 2;
        edge(before, lit ^ 1);
        edge(lit, before ^ 1);
        edge(before, some);
        edge(some ^ 1, before ^ 1);
        edge(lit, some);
        edge(some ^ 1, lit ^ 1);
        before = some;
      }
    }
    return consistent(size, head, nxt, to);
  };
  const values = Int32Array.from(recipes, (r) => r[0]).sort();
  let lo = 0;
  let hi = values.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (possible(values[mid])) hi = mid;
    else lo = mid + 1;
  }
  return lo < values.length ? values[lo] : -1;
}

let pos = 0;
const n = data[pos++];
const m = data[pos++];
const recipes = [];
for (let r = 0; r < 2 * n; r++) {
  const h = data[pos++];
  const k = data[pos++];
  recipes.push([h, data.slice(pos, pos + k)]);
  pos += k;
}
console.log(String(shortestDay(n, m, recipes)));
