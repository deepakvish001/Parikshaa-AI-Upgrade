const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] for i = 1..n-1 is the parent (0-based) of station i. Return n lengths.
function longestRuns(n, parent, c) {
  const store = new Array(n).fill(null);
  const out = new Array(n).fill(1);
  const kids = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) kids[parent[i]].push(i);
  for (let v = n - 1; v >= 0; v--) {
    let heavy = -1;
    for (const u of kids[v]) if (heavy < 0 || store[u].size > store[heavy].size) heavy = u;
    const cur = heavy < 0 ? new Map() : store[heavy];
    let top = heavy < 0 ? 1 : out[heavy];
    const add = (x) => {
      if (cur.has(x)) return;
      const left = cur.get(x - 1) || 0;
      const right = cur.get(x + 1) || 0;
      const size = left + 1 + right;
      cur.set(x, size);
      cur.set(x - left, size);
      cur.set(x + right, size);
      if (size > top) top = size;
    };
    add(c[v]);
    for (const u of kids[v]) {
      if (u === heavy) continue;
      for (const x of store[u].keys()) add(x);
      store[u] = null;
    }
    store[v] = cur;
    out[v] = top;
  }
  return out;
}

const n = data[0];
const c = data.slice(1, n + 1);
const parent = [0, ...data.slice(n + 1, 2 * n).map((x) => x - 1)];
console.log(longestRuns(n, parent, c).join(" "));
