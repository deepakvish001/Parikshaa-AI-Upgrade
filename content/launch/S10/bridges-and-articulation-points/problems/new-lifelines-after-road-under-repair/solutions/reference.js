const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads[e] = [u, v]. Return one count for every road.
function newLifelines(n, roads) {
  const random = () => (Math.random() * 4294967296) | 0;
  const m = roads.length;
  const head = new Int32Array(n + 1).fill(-1);
  const nxt = new Int32Array(2 * m), to = new Int32Array(2 * m);
  for (let e = 0; e < m; e++) {
    const [u, v] = roads[e];
    to[2 * e] = v; nxt[2 * e] = head[u]; head[u] = 2 * e;
    to[2 * e + 1] = u; nxt[2 * e + 1] = head[v]; head[v] = 2 * e + 1;
  }
  const at = head.slice();
  const tin = new Int32Array(n + 1), parent = new Int32Array(n + 1);
  const via = new Int32Array(n + 1).fill(-1);
  const accA = new Int32Array(n + 1), accB = new Int32Array(n + 1);
  const valA = new Int32Array(m), valB = new Int32Array(m);
  const order = [];
  for (let root = 1; root <= n; root++) {
    if (tin[root]) continue;
    order.push(root);
    tin[root] = order.length;
    const st = [root];
    while (st.length) {
      const u = st[st.length - 1];
      const a = at[u];
      if (a < 0) { st.pop(); continue; }
      at[u] = nxt[a];
      const v = to[a], e = a >> 1;
      if (!tin[v]) {
        order.push(v);
        tin[v] = order.length;
        parent[v] = u;
        via[v] = e;
        st.push(v);
      } else if (e !== via[u] && tin[v] < tin[u]) {
        valA[e] = random();
        valB[e] = random();
        accA[u] ^= valA[e]; accA[v] ^= valA[e];
        accB[u] ^= valB[e]; accB[v] ^= valB[e];
      }
    }
  }
  for (let i = n - 1; i >= 0; i--) {
    const u = order[i];
    if (parent[u]) {
      valA[via[u]] = accA[u];
      valB[via[u]] = accB[u];
      accA[parent[u]] ^= accA[u];
      accB[parent[u]] ^= accB[u];
    }
  }
  const keys = [];
  const count = new Map();
  for (let i = 0; i < m; i++) {
    const key = valA[i] + "," + valB[i];
    keys.push(key);
    count.set(key, (count.get(key) || 0) + 1);
  }
  const out = [];
  for (let i = 0; i < m; i++) out.push(valA[i] || valB[i] ? count.get(keys[i]) - 1 : 0);
  return out;
}

const [n, m] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(newLifelines(n, roads).join(" "));
