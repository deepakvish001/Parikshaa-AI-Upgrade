const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Tarjan without recursion. A road between two groups goes from the larger number to the smaller.
function makeGroups(n, m, from, to, comp) {
  const head = new Int32Array(n + 1).fill(-1), next = new Int32Array(m);
  const seen = new Int32Array(n + 1), low = new Int32Array(n + 1);
  const work = new Int32Array(n + 1), held = new Int32Array(n + 1);
  comp.fill(-1);
  for (let i = 0; i < m; i++) {
    next[i] = head[from[i]];
    head[from[i]] = i;
  }
  let timer = 0, total = 0, depth = 0, size = 0;
  for (let start = 1; start <= n; start++) {
    if (seen[start]) continue;
    seen[start] = low[start] = ++timer;
    held[size++] = start;
    work[depth++] = start;
    while (depth > 0) {
      const u = work[depth - 1];
      if (head[u] >= 0) {
        const v = to[head[u]];
        head[u] = next[head[u]];
        if (!seen[v]) {
          seen[v] = low[v] = ++timer;
          held[size++] = v;
          work[depth++] = v;
        } else if (comp[v] < 0 && seen[v] < low[u]) {
          low[u] = seen[v];
        }
      } else {
        depth--;
        if (depth > 0 && low[u] < low[work[depth - 1]]) low[work[depth - 1]] = low[u];
        if (low[u] === seen[u]) {
          let x;
          do {
            x = held[--size];
            comp[x] = total;
          } while (x !== u);
          total++;
        }
      }
    }
  }
  return total;
}
// Path i goes from from[i] to to[i]. Return [best score, villages on every best walk].
function bestWalk(n, from, to) {
  const m = from.length;
  const comp = new Int32Array(n + 1);
  const total = makeGroups(n, m, from, to, comp);
  const size = new Int32Array(total), head = new Int32Array(total).fill(-1), next = new Int32Array(m);
  for (let x = 1; x <= n; x++) size[comp[x]]++;
  for (let i = 0; i < m; i++) {
    const c = comp[from[i]];
    next[i] = head[c];
    head[c] = i;
  }
  const down = new Int32Array(total), above = new Int32Array(total), up = new Int32Array(total);
  for (let c = 0; c < total; c++) {
    let below = 0;
    for (let e = head[c]; e >= 0; e = next[e])
      if (comp[to[e]] !== c) below = Math.max(below, down[comp[to[e]]]);
    down[c] = size[c] + below;
  }
  let best = 0;
  for (let c = total - 1; c >= 0; c--) {
    up[c] = size[c] + above[c];
    best = Math.max(best, down[c]);
    for (let e = head[c]; e >= 0; e = next[e]) {
      const d = comp[to[e]];
      if (d !== c) above[d] = Math.max(above[d], up[c]);
    }
  }
  const cover = new Int32Array(best + 1), crowded = new Int32Array(best + 1);
  for (let c = 0; c < total; c++)
    if (up[c] + down[c] - size[c] === best) {
      cover[up[c] - size[c]]++;
      cover[up[c]]--;
    }
  let on = 0;
  for (let i = 0; i < best; i++) {
    on += cover[i];
    crowded[i + 1] = crowded[i] + (on > 1 ? 1 : 0);
  }
  let forced = 0;
  for (let c = 0; c < total; c++)
    if (up[c] + down[c] - size[c] === best && crowded[up[c]] === crowded[up[c] - size[c]]) forced += size[c];
  return [best, forced];
}

const n = data[0], m = data[1];
const from = new Int32Array(m), to = new Int32Array(m);
for (let i = 0; i < m; i++) {
  from[i] = data[2 + 2 * i];
  to[i] = data[3 + 2 * i];
}
console.log(bestWalk(n, from, to).join(" "));
