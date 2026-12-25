const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function components(graph) {
  const size = graph.length;
  const index = new Int32Array(size);
  const low = new Int32Array(size);
  const comp = new Int32Array(size).fill(-1);
  const edge = new Int32Array(size);
  const st = [];
  const path = [];
  let clock = 0;
  let found = 0;
  for (let root = 0; root < size; root++) {
    if (index[root]) continue;
    path.push(root);
    while (path.length) {
      const x = path[path.length - 1];
      if (!index[x]) {
        index[x] = low[x] = ++clock;
        st.push(x);
      }
      if (edge[x] < graph[x].length) {
        const y = graph[x][edge[x]++];
        if (!index[y]) path.push(y);
        else if (comp[y] < 0) low[x] = Math.min(low[x], index[y]);
        continue;
      }
      path.pop();
      if (path.length) low[path[path.length - 1]] = Math.min(low[path[path.length - 1]], low[x]);
      if (low[x] === index[x]) {
        let y;
        do {
          y = st.pop();
          comp[y] = found;
        } while (y !== x);
        found++;
      }
    }
  }
  return comp;
}

// crews[i] = [s1, t1, s2, t2, loud]. Return n letters A or B, or "" if there is no way.
function bookSlots(n, crews) {
  const m = 2 * n;
  const start = [];
  const stop = [];
  const loud = [];
  for (const [a, b, c, d, noisy] of crews) {
    start.push(a, c);
    stop.push(b, d);
    loud.push(noisy, noisy);
  }
  const order = [...start.keys()].sort((p, q) => start[p] - start[q]);
  const begins = order.map((p) => start[p]);
  let leaves = 1;
  while (leaves < m) leaves *= 2;
  const graph = Array.from({ length: m + 4 * leaves }, () => []);
  const node = (tree, k) => {
    if (k < leaves) return m + 2 * (tree * leaves + k);
    if (k - leaves >= m) return -1;
    const p = order[k - leaves];
    return tree === 0 || loud[p] ? p : -1;
  };
  const both = (a, b) => {
    graph[a].push(b);
    graph[b ^ 1].push(a ^ 1);
  };
  for (let tree = 0; tree < 2; tree++) {
    for (let k = 2; k < 2 * leaves; k++) {
      const child = node(tree, k);
      if (child >= 0) both(child, node(tree, k >> 1));
    }
  }
  for (let at = 0; at < m; at++) {
    const p = order[at];
    const tree = loud[p] ? 0 : 1;
    let left = 0;
    let right = m;
    while (left < right) {
      const mid = (left + right) >> 1;
      if (begins[mid] <= stop[p]) left = mid + 1;
      else right = mid;
    }
    for (let lo = leaves + at + 1, hi = leaves + left; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) {
        const other = node(tree, lo++);
        if (other >= 0) both(p, other ^ 1);
      }
      if (hi & 1) {
        const other = node(tree, --hi);
        if (other >= 0) both(p, other ^ 1);
      }
    }
  }
  const comp = components(graph);
  for (let x = 0; x < comp.length; x += 2) if (comp[x] === comp[x + 1]) return "";
  let plan = "";
  for (let i = 0; i < n; i++) plan += comp[2 * i] < comp[2 * i + 1] ? "A" : "B";
  return plan;
}

const n = data[0];
const crews = [];
for (let i = 0; i < n; i++) crews.push(data.slice(1 + 5 * i, 6 + 5 * i));
const plan = bookSlots(n, crews);
console.log(plan ? "YES\n" + plan : "NO");
