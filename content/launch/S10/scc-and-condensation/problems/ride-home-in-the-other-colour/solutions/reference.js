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
// Ropeway i goes from from[i] to to[i]. Return the number of lucky villages.
function oddHomes(n, from, to) {
  const m = from.length;
  const comp = new Int32Array(n + 1);
  const total = makeGroups(n, m, from, to, comp);
  const head = new Int32Array(n + 1).fill(-1), next = new Int32Array(m);
  const colour = new Int32Array(n + 1).fill(-1), todo = new Int32Array(n + 1);
  const size = new Int32Array(total), lucky = new Uint8Array(total);
  for (let i = 0; i < m; i++) {
    next[i] = head[from[i]];
    head[from[i]] = i;
  }
  for (let start = 1; start <= n; start++) {
    size[comp[start]]++;
    if (colour[start] >= 0) continue;
    colour[start] = 0;
    let depth = 0;
    todo[depth++] = start;
    while (depth > 0) {
      const u = todo[--depth];
      for (let e = head[u]; e >= 0; e = next[e]) {
        const v = to[e];
        if (comp[v] === comp[u] && colour[v] < 0) {
          colour[v] = 1 - colour[u];
          todo[depth++] = v;
        }
      }
    }
  }
  for (let i = 0; i < m; i++)
    if (comp[from[i]] === comp[to[i]] && colour[from[i]] === colour[to[i]]) lucky[comp[from[i]]] = 1;
  let answer = 0;
  for (let c = 0; c < total; c++)
    if (lucky[c]) answer += size[c];
  return answer;
}

const n = data[0], m = data[1];
const from = new Int32Array(m), to = new Int32Array(m);
for (let i = 0; i < m; i++) {
  from[i] = data[2 + 2 * i];
  to[i] = data[3 + 2 * i];
}
console.log(oddHomes(n, from, to));
