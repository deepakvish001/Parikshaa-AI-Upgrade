const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// windows[i] = [lo, hi] of boat i + 1. rules hold [type, u, v, s]. Return the hours, or [].
function departures(n, K, windows, rules) {
  const width = K + 1;
  const total = 2 * n * width;
  const edges = Array.from({ length: total }, () => []);
  const lit = (boat, a) => 2 * (boat * width + Math.max(1, Math.min(width, a)) - 1);
  const either = (x, y) => {
    edges[x ^ 1].push(y);
    edges[y ^ 1].push(x);
  };
  windows.forEach(([lo, hi], i) => {
    either(lit(i, lo), lit(i, lo));
    either(lit(i, hi + 1) ^ 1, lit(i, hi + 1) ^ 1);
    for (let a = 1; a < width; a++) either(lit(i, a + 1) ^ 1, lit(i, a));
  });
  for (const [kind, p, q, s] of rules) {
    const u = p - 1;
    const v = q - 1;
    for (let a = 1; a <= K; a++) {
      if (kind === 1) either(lit(u, a) ^ 1, lit(v, s - a + 1) ^ 1);
      else if (kind === 2) either(lit(u, a + 1), lit(v, s - a));
      else either(lit(v, a) ^ 1, lit(u, a + s));
    }
  }
  const low = new Int32Array(total);
  const seen = new Int32Array(total);
  const at = new Int32Array(total);
  const comp = new Int32Array(total).fill(-1);
  const stack = [];
  let clock = 0;
  let parts = 0;
  for (let root = 0; root < total; root++) {
    if (seen[root]) continue;
    const work = [root];
    while (work.length) {
      const x = work[work.length - 1];
      if (!seen[x]) {
        seen[x] = low[x] = ++clock;
        stack.push(x);
      }
      if (at[x] < edges[x].length) {
        const y = edges[x][at[x]++];
        if (!seen[y]) work.push(y);
        else if (comp[y] < 0) low[x] = Math.min(low[x], seen[y]);
        continue;
      }
      work.pop();
      if (low[x] === seen[x]) {
        let y;
        do {
          y = stack.pop();
          comp[y] = parts;
        } while (y !== x);
        parts++;
      }
      if (work.length) {
        const p = work[work.length - 1];
        low[p] = Math.min(low[p], low[x]);
      }
    }
  }
  const hours = new Array(n).fill(0);
  for (let i = 0; i < n; i++)
    for (let a = 1; a <= width; a++) {
      const x = lit(i, a);
      if (comp[x] === comp[x ^ 1]) return [];
      if (comp[x] < comp[x ^ 1]) hours[i] = a;
    }
  return hours;
}

const [n, K, m] = data;
const windows = [];
const rules = [];
for (let i = 0; i < n; i++) windows.push(data.slice(3 + 2 * i, 5 + 2 * i));
for (let i = 0; i < m; i++) rules.push(data.slice(3 + 2 * n + 4 * i, 7 + 2 * n + 4 * i));
const hours = departures(n, K, windows, rules);
console.log(hours.length ? "YES\n" + hours.join(" ") : "NO");
