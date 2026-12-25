const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// posts: villages that have a post. roads[e] = [u, v]. Return [village, still exposed].
function onePost(n, posts, roads) {
  const m = roads.length;
  const head = new Int32Array(n + 1).fill(-1);
  const nxt = new Int32Array(2 * m), to = new Int32Array(2 * m);
  for (let e = 0; e < m; e++) {
    const [u, v] = roads[e];
    to[2 * e] = v; nxt[2 * e] = head[u]; head[u] = 2 * e;
    to[2 * e + 1] = u; nxt[2 * e + 1] = head[v]; head[v] = 2 * e + 1;
  }
  const at = head.slice();
  const tin = new Int32Array(n + 1), low = new Int32Array(n + 1), parent = new Int32Array(n + 1);
  const via = new Int32Array(n + 1).fill(-1);
  const start = posts[0];
  const order = [start], st = [start];
  tin[start] = low[start] = 1;
  while (st.length) {
    const u = st[st.length - 1];
    const a = at[u];
    if (a >= 0) {
      at[u] = nxt[a];
      const v = to[a], e = a >> 1;
      if (!tin[v]) {
        order.push(v);
        tin[v] = low[v] = order.length;
        parent[v] = u;
        via[v] = e;
        st.push(v);
      } else if (e !== via[u]) {
        low[u] = Math.min(low[u], tin[v]);
      }
    } else {
      st.pop();
      if (parent[u]) low[parent[u]] = Math.min(low[parent[u]], low[u]);
    }
  }
  const group = new Int32Array(n + 1);
  const up = [], size = [], smallest = [];
  for (const u of order) {
    const p = parent[u];
    if (p && low[u] <= tin[p]) {
      group[u] = group[p];
    } else {
      group[u] = up.length;
      up.push(p ? group[p] : 0);
      size.push(0);
      smallest.push(u);
    }
    const c = group[u];
    size[c]++;
    smallest[c] = Math.min(smallest[c], u);
  }
  const total = up.length;
  const has = new Array(total).fill(false);
  for (const p of posts) has[group[p]] = true;
  for (let c = total - 1; c > 0; c--) if (has[c]) has[up[c]] = true;
  const gain = new Array(total).fill(0);
  let exposed = 0, top = 0;
  for (let c = 0; c < total; c++) {
    if (!has[c]) {
      gain[c] = gain[up[c]] + size[c];
      exposed += size[c];
      top = Math.max(top, gain[c]);
    }
  }
  let village = n + 1;
  for (let c = 0; c < total; c++) if (gain[c] === top) village = Math.min(village, smallest[c]);
  return [village, exposed - top];
}

const [n, m, k] = data;
const posts = data.slice(3, 3 + k);
const roads = [];
for (let i = 0; i < m; i++) roads.push([data[3 + k + 2 * i], data[4 + k + 2 * i]]);
console.log(onePost(n, posts, roads).join(" "));
