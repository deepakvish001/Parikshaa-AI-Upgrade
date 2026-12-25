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
function largestCircle(n, from, to, day) {
  const comp = new Int32Array(n + 1);
  const total = makeGroups(n, day, from, to, comp);
  const size = new Int32Array(total);
  let best = 0;
  for (let x = 1; x <= n; x++) best = Math.max(best, ++size[comp[x]]);
  return best;
}

// Track i (from from[i] to to[i]) opens on day i + 1. Return the day, or -1.
function firstDay(n, k, from, to) {
  const m = from.length;
  let low = 1, high = m + 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (largestCircle(n, from, to, mid) >= k) high = mid;
    else low = mid + 1;
  }
  return low <= m ? low : -1;
}

const n = data[0], m = data[1], k = data[2];
const from = new Int32Array(m), to = new Int32Array(m);
for (let i = 0; i < m; i++) {
  from[i] = data[3 + 2 * i];
  to[i] = data[4 + 2 * i];
}
console.log(firstDay(n, k, from, to));
