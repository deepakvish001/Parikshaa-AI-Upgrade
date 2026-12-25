const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function componentsOf(adj) {
  const size = adj.length;
  const index = new Int32Array(size), low = new Int32Array(size), comp = new Int32Array(size).fill(-1);
  const ptr = new Int32Array(size), stk = [], work = [];
  let timer = 0, found = 0;
  for (let root = 0; root < size; root++) {
    if (index[root]) continue;
    index[root] = low[root] = ++timer;
    stk.push(root);
    work.push(root);
    while (work.length) {
      const x = work[work.length - 1];
      if (ptr[x] < adj[x].length) {
        const y = adj[x][ptr[x]++];
        if (!index[y]) {
          index[y] = low[y] = ++timer;
          stk.push(y);
          work.push(y);
        } else if (comp[y] < 0) low[x] = Math.min(low[x], index[y]);
      } else {
        work.pop();
        if (work.length) {
          const p = work[work.length - 1];
          low[p] = Math.min(low[p], low[x]);
        }
        if (low[x] === index[x]) {
          let y;
          do {
            y = stk.pop();
            comp[y] = found;
          } while (y !== x);
          found++;
        }
      }
    }
  }
  return comp;
}

// rules[j] = [type, u, v, c]. Return n openings, or [] when none exist.
function valveSettings(n, k, rules) {
  const width = k + 2;
  const adj = Array.from({ length: 2 * n * width }, () => []);
  const on = (i, level) => 2 * (i * width + Math.min(Math.max(level, 0), k + 1));
  const either = (a, b) => {
    adj[a ^ 1].push(b);
    adj[b ^ 1].push(a);
  };
  for (let i = 0; i < n; i++) {
    either(on(i, 0), on(i, 0));
    either(on(i, k + 1) ^ 1, on(i, k + 1) ^ 1);
    for (let level = 0; level <= k; level++) either(on(i, level + 1) ^ 1, on(i, level));
  }
  for (const [type, a, b, c] of rules) {
    const u = a - 1, v = b - 1;
    for (let level = 0; level <= k; level++) {
      if (type === 1) either(on(u, level) ^ 1, on(v, c - level + 1) ^ 1);
      else if (type === 2) either(on(u, level + 1), on(v, c - level));
      else either(on(u, level) ^ 1, on(v, level - c));
    }
  }
  const comp = componentsOf(adj), values = [];
  for (let i = 0; i < n; i++) {
    let best = 0;
    for (let level = 0; level <= k + 1; level++) {
      const x = on(i, level);
      if (comp[x] === comp[x ^ 1]) return [];
      if (level <= k && comp[x] < comp[x ^ 1]) best = level;
    }
    values.push(best);
  }
  return values;
}

const [n, m, k] = data;
const rules = [];
for (let i = 0; i < m; i++) rules.push(data.slice(3 + 4 * i, 7 + 4 * i));
const values = valveSettings(n, k, rules);
console.log(values.length ? "YES\n" + values.join(" ") : "NO");
