const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads[i] = [u, v]. Return [smallest risk, number of pairs].
function bestRoad(n, roads) {
  const m = roads.length;
  const head = new Int32Array(n + 1).fill(-1);
  const nxt = new Int32Array(2 * m);
  const to = new Int32Array(2 * m);
  for (let i = 0; i < m; i++) {
    const [u, v] = roads[i];
    to[2 * i] = v;
    nxt[2 * i] = head[u];
    head[u] = 2 * i;
    to[2 * i + 1] = u;
    nxt[2 * i + 1] = head[v];
    head[v] = 2 * i + 1;
  }
  const tin = new Int32Array(n + 1);
  const low = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const parent = new Int32Array(n + 1);
  const used = new Int32Array(n + 1).fill(-1);
  const it = head.slice();
  const order = [1];
  const st = [1];
  tin[1] = low[1] = 1;
  while (st.length) {
    const a = st[st.length - 1];
    const e = it[a];
    if (e >= 0) {
      it[a] = nxt[e];
      if (e >> 1 === used[a]) continue;
      const b = to[e];
      if (tin[b]) {
        low[a] = Math.min(low[a], tin[b]);
      } else {
        order.push(b);
        tin[b] = low[b] = order.length;
        parent[b] = a;
        used[b] = e >> 1;
        st.push(b);
      }
    } else {
      st.pop();
      const p = parent[a];
      if (p) {
        size[p] += size[a];
        low[p] = Math.min(low[p], low[a]);
      }
    }
  }
  const down = new Array(n + 1).fill(0);
  const ends = new Array(n + 1).fill(1);
  let total = 0, best = -1, ways = 0;
  for (let i = n - 1; i > 0; i--) {
    const a = order[i], p = parent[a];
    const weight = low[a] > tin[p] ? size[a] * (n - size[a]) : 0;
    total += weight;
    const length = down[a] + weight;
    const through = down[p] + length;
    if (through > best) {
      best = through;
      ways = ends[p] * ends[a];
    } else if (through === best) {
      ways += ends[p] * ends[a];
    }
    if (length > down[p]) {
      down[p] = length;
      ends[p] = ends[a];
    } else if (length === down[p]) {
      ends[p] += ends[a];
    }
  }
  return [total - best, ways];
}

const n = data[0], m = data[1];
const roads = [];
for (let i = 0; i < m; i++) roads.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(bestRoad(n, roads).join(" "));
