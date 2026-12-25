const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function possible(limit, n, start, fin, noise, order) {
  for (let i = 0; i < n; i++) if (noise[2 * i] > limit && noise[2 * i + 1] > limit) return false;
  const live = order.filter((w) => noise[w] <= limit);
  const m = live.length, total = 2 * n + 2 * m;
  const none = (v) => (v < m ? 2 * n + v : live[v - m] ^ 1);
  const some = (v) => (v < m ? 2 * n + m + v : live[v - m]);
  const from = [], to = [];
  const edge = (x, y) => {
    from.push(x);
    to.push(y);
  };
  for (let v = 1; v < m; v++)
    for (let k = 2 * v; k <= 2 * v + 1; k++) {
      edge(none(v), none(k));
      edge(some(k), some(v));
    }
  for (let w = 0; w < 2 * n; w++) if (noise[w] > limit) edge(w, w ^ 1);
  for (let i = 0; i < m; i++) {
    const w = live[i];
    let lo = i + 1, hi = m;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (start[live[mid]] <= fin[w]) lo = mid + 1;
      else hi = mid;
    }
    const clash = (v) => {
      edge(w, none(v));
      edge(some(v), w ^ 1);
    };
    for (let left = i + 1 + m, right = lo + m; left < right; left >>= 1, right >>= 1) {
      if (left & 1) clash(left++);
      if (right & 1) clash(--right);
    }
  }
  const head = new Int32Array(total + 1), next = new Int32Array(to.length);
  for (const x of from) head[x + 1]++;
  for (let i = 0; i < total; i++) head[i + 1] += head[i];
  const at = head.slice(0, total);
  for (let e = 0; e < to.length; e++) next[at[from[e]]++] = to[e];
  at.set(head.subarray(0, total));
  const seen = new Int32Array(total), low = new Int32Array(total), comp = new Int32Array(total).fill(-1);
  const st = [], path = [];
  let clock = 0, parts = 0;
  for (let root = 0; root < total; root++) {
    if (seen[root]) continue;
    seen[root] = low[root] = ++clock;
    st.push(root);
    path.push(root);
    while (path.length) {
      const x = path[path.length - 1];
      if (at[x] < head[x + 1]) {
        const y = next[at[x]++];
        if (!seen[y]) {
          seen[y] = low[y] = ++clock;
          st.push(y);
          path.push(y);
        } else if (comp[y] < 0) low[x] = Math.min(low[x], seen[y]);
        continue;
      }
      path.pop();
      if (path.length) {
        const up = path[path.length - 1];
        low[up] = Math.min(low[up], low[x]);
      }
      if (low[x] === seen[x]) {
        let y;
        do {
          y = st.pop();
          comp[y] = parts;
        } while (y !== x);
        parts++;
      }
    }
  }
  for (let i = 0; i < n; i++) if (comp[2 * i] === comp[2 * i + 1]) return false;
  for (let v = 1; v < m; v++) if (comp[2 * n + v] === comp[2 * n + m + v]) return false;
  return true;
}

// passes[i] = [d, a, p, b, q]. Return the smallest possible largest noise, or -1.
function minNoise(n, passes) {
  const start = [], fin = [], noise = [];
  for (const [d, a, p, b, q] of passes) {
    start.push(a, b);
    fin.push(a + d - 1, b + d - 1);
    noise.push(p, q);
  }
  const order = start.map((_, w) => w).sort((x, y) => start[x] - start[y]);
  const values = [...noise].sort((x, y) => x - y);
  let lo = 0, hi = values.length - 1;
  if (!possible(values[hi], n, start, fin, noise, order)) return -1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (possible(values[mid], n, start, fin, noise, order)) hi = mid;
    else lo = mid + 1;
  }
  return values[lo];
}

const n = data[0];
const passes = [];
for (let i = 0; i < n; i++) passes.push(data.slice(1 + 5 * i, 6 + 5 * i));
console.log(minNoise(n, passes));
