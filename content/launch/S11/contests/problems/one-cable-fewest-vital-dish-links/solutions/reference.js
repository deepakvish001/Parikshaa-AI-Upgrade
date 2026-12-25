const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// dish: the dish rooms; edges: [u, v] pairs. Return the smallest number of vital cables.
function vitalLinks(n, dish, edges) {
  const head = Array.from({ length: n + 1 }, () => []);
  edges.forEach(([u, v], i) => {
    head[u].push([v, i]);
    head[v].push([u, i]);
  });
  const below = new Int32Array(n + 1), disc = new Int32Array(n + 1), low = new Int32Array(n + 1);
  const far = new Int32Array(n + 1), at = new Int32Array(n + 1), via = new Int32Array(n + 1).fill(-1);
  for (const d of dish) below[d] = 1;
  const k = dish.length;
  let timer = 1, total = 0, longest = 0;
  disc[1] = low[1] = 1;
  const st = [1];
  while (st.length) {
    const x = st[st.length - 1];
    if (at[x] < head[x].length) {
      const [y, i] = head[x][at[x]++];
      if (i === via[x]) continue;
      if (!disc[y]) {
        disc[y] = low[y] = ++timer;
        via[y] = i;
        st.push(y);
      } else low[x] = Math.min(low[x], disc[y]);
      continue;
    }
    st.pop();
    if (!st.length) break;
    const p = st[st.length - 1];
    below[p] += below[x];
    low[p] = Math.min(low[p], low[x]);
    const w = low[x] > disc[p] && below[x] > 0 && below[x] < k ? 1 : 0;
    total += w;
    longest = Math.max(longest, far[p] + far[x] + w);
    far[p] = Math.max(far[p], far[x] + w);
  }
  return total - longest;
}

const [n, m, k] = data;
const dish = data.slice(3, 3 + k);
const edges = [];
for (let i = 0; i < m; i++) edges.push([data[3 + k + 2 * i], data[4 + k + 2 * i]]);
console.log(vitalLinks(n, dish, edges));
