const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// marked: ration islands; causeway i joins eu[i] and ev[i]. Return the number of new causeways.
function newCauseways(n, marked, eu, ev) {
  const m = eu.length;
  const head = new Int32Array(n + 1).fill(-1), next = new Int32Array(2 * m), to = new Int32Array(2 * m);
  for (let i = 0; i < m; i++) {
    to[2 * i] = ev[i];
    next[2 * i] = head[eu[i]];
    head[eu[i]] = 2 * i;
    to[2 * i + 1] = eu[i];
    next[2 * i + 1] = head[ev[i]];
    head[ev[i]] = 2 * i + 1;
  }
  const cnt = new Int32Array(n + 1), tin = new Int32Array(n + 1), low = new Int32Array(n + 1);
  const par = new Int32Array(n + 1), via = new Int32Array(n + 1), cur = head.slice();
  const group = new Int32Array(n + 1);
  for (let i = 0; i <= n; i++) group[i] = i;
  const find = (x) => {
    while (group[x] !== x) x = group[x] = group[group[x]];
    return x;
  };
  for (const x of marked) cnt[x] = 1;
  const root = marked[0], needed = [], st = [root];
  let timer = 1;
  tin[root] = low[root] = 1;
  via[root] = -1;
  while (st.length) {
    const v = st[st.length - 1];
    if (cur[v] >= 0) {
      const slot = cur[v];
      cur[v] = next[slot];
      const w = to[slot];
      if (slot >> 1 === via[v]) continue;
      if (tin[w]) {
        low[v] = Math.min(low[v], tin[w]);
      } else {
        tin[w] = low[w] = ++timer;
        via[w] = slot >> 1;
        par[w] = v;
        st.push(w);
      }
      continue;
    }
    st.pop();
    const p = par[v];
    if (p) {
      cnt[p] += cnt[v];
      low[p] = Math.min(low[p], low[v]);
      if (low[v] <= tin[p]) group[find(v)] = find(p);
      else if (cnt[v]) needed.push([p, v]);
    }
  }
  const degree = new Int32Array(n + 1);
  for (const [p, v] of needed) {
    degree[find(p)]++;
    degree[find(v)]++;
  }
  let ends = 0;
  for (const d of degree) if (d === 1) ends++;
  return (ends + 1) >> 1;
}

const [n, m, k] = data;
const marked = data.slice(3, 3 + k);
const eu = [], ev = [];
for (let i = 0; i < m; i++) {
  eu.push(data[3 + k + 2 * i]);
  ev.push(data[4 + k + 2 * i]);
}
console.log(newCauseways(n, marked, eu, ev));
