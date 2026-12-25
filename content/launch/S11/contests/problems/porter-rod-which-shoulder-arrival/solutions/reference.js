const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lane i joins a[i] and b[i]. Return a string of n letters from L, R, B.
function shoulders(n, m, a, b) {
  const g = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < m; i++) {
    g[a[i]].push(b[i]);
    g[b[i]].push(a[i]);
  }
  const num = new Int32Array(n + 1), low = new Int32Array(n + 1), odd = new Int32Array(n + 1);
  const par = new Int32Array(n + 1), nxt = new Int32Array(n + 1);
  const st = [1], edges = [], blocks = [];
  let clk = 1;
  num[1] = low[1] = 1;
  while (st.length > 0) {
    const u = st[st.length - 1];
    if (nxt[u] < g[u].length) {
      const v = g[u][nxt[u]++];
      if (!num[v]) {
        num[v] = low[v] = ++clk;
        par[v] = u;
        odd[v] = odd[u] ^ 1;
        edges.push([u, v]);
        st.push(v);
      } else if (v !== par[u] && num[v] < num[u]) {
        edges.push([u, v]);
        low[u] = Math.min(low[u], num[v]);
      }
      continue;
    }
    st.pop();
    const p = par[u];
    if (!p) continue;
    low[p] = Math.min(low[p], low[u]);
    if (low[u] >= num[p]) {
      const block = { top: p, bad: false, inside: [] };
      for (;;) {
        const [x, y] = edges.pop();
        if (odd[x] === odd[y]) block.bad = true;
        if (par[y] === x) block.inside.push(y);
        if (x === p && y === u) break;
      }
      blocks.push(block);
    }
  }
  const open = new Array(n + 1).fill(false);
  for (let i = blocks.length - 1; i >= 0; i--)
    for (const x of blocks[i].inside) open[x] = open[blocks[i].top] || blocks[i].bad;
  let result = "";
  for (let x = 1; x <= n; x++) result += open[x] ? "B" : odd[x] ? "R" : "L";
  return result;
}

const n = data[0], m = data[1];
const a = [], b = [];
for (let i = 0; i < m; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
console.log(shoulders(n, m, a, b));
