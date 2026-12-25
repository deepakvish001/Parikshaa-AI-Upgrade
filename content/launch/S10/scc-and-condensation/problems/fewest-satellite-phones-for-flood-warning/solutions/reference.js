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
// Road i goes from from[i] to to[i]. Return [phones, total].
function warningPlan(n, cost, radio, from, to) {
  const m = from.length;
  const comp = new Int32Array(n + 1);
  const totalGroups = makeGroups(n, m, from, to, comp);
  const fed = new Uint8Array(totalGroups), heard = new Uint8Array(totalGroups);
  const cheap = new Int32Array(totalGroups).fill(1000000000);
  for (let i = 0; i < m; i++)
    if (comp[from[i]] !== comp[to[i]]) fed[comp[to[i]]] = 1;
  for (let x = 1; x <= n; x++) {
    const c = comp[x];
    cheap[c] = Math.min(cheap[c], cost[x]);
    if (radio[x]) heard[c] = 1;
  }
  let phones = 0, total = 0;
  for (let c = 0; c < totalGroups; c++) {
    if (!fed[c] && !heard[c]) {
      phones++;
      total += cheap[c];
    }
  }
  return [phones, total];
}

const n = data[0], m = data[1];
const cost = [0, ...data.slice(2, 2 + n)];
const radio = [0, ...data.slice(2 + n, 2 + 2 * n)];
const from = new Int32Array(m), to = new Int32Array(m);
for (let i = 0; i < m; i++) {
  from[i] = data[2 + 2 * n + 2 * i];
  to[i] = data[3 + 2 * n + 2 * i];
}
console.log(warningPlan(n, cost, radio, from, to).join(" "));
