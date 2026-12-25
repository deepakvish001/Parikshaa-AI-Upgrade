const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return a string of "1" / "2", or null when there is no plan.
function planAnnouncements(p, q, d) {
  const n = d.length;
  const total = 2 * n;
  const begin = [];
  const finish = [];
  for (let i = 0; i < n; i++) {
    begin.push(p[i], q[i]);
    finish.push(p[i] + d[i], q[i] + d[i]);
  }
  const order = begin.map((_, x) => x).sort((a, b) => begin[a] - begin[b] || a - b);
  const starts = order.map((x) => begin[x]);
  const place = new Int32Array(total);
  order.forEach((x, k) => (place[x] = k));
  let size = 1;
  while (size < total) size *= 2;
  const count = total + 4 * size;
  const graph = Array.from({ length: count }, () => []);
  const implies = (u, v) => {
    graph[u].push(v);
    graph[v ^ 1].push(u ^ 1);
  };
  for (let node = 2; node < 2 * size; node++) implies(total + 2 * (node >> 1), total + 2 * node);
  for (let k = 0; k < total; k++) implies(total + 2 * (size + k), order[k] ^ 1);
  const lowerBound = (key) => {
    let lo = 0;
    let hi = total;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (starts[mid] < key) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  for (let x = 0; x < total; x++) {
    const lo = lowerBound(begin[x]);
    const hi = lowerBound(finish[x]);
    let cut = lo;
    const skips = [Math.min(place[x], place[x ^ 1]), Math.max(place[x], place[x ^ 1]), hi];
    for (const skip of skips) {
      let left = cut + size;
      let right = Math.min(skip, hi) + size;
      while (left < right) {
        if (left & 1) implies(x, total + 2 * left++);
        if (right & 1) implies(x, total + 2 * --right);
        left >>= 1;
        right >>= 1;
      }
      cut = Math.max(cut, skip + 1);
    }
  }
  const index = new Int32Array(count);
  const low = new Int32Array(count);
  const comp = new Int32Array(count).fill(-1);
  const edge = new Int32Array(count);
  const stk = [];
  const work = [];
  let timer = 0;
  let parts = 0;
  for (let root = 0; root < count; root++) {
    if (index[root]) continue;
    index[root] = low[root] = ++timer;
    stk.push(root);
    work.push(root);
    while (work.length) {
      const v = work[work.length - 1];
      if (edge[v] < graph[v].length) {
        const u = graph[v][edge[v]++];
        if (!index[u]) {
          index[u] = low[u] = ++timer;
          stk.push(u);
          work.push(u);
        } else if (comp[u] < 0 && index[u] < low[v]) {
          low[v] = index[u];
        }
        continue;
      }
      work.pop();
      if (work.length) {
        const up = work[work.length - 1];
        if (low[v] < low[up]) low[up] = low[v];
      }
      if (low[v] === index[v]) {
        let u;
        do {
          u = stk.pop();
          comp[u] = parts;
        } while (u !== v);
        parts++;
      }
    }
  }
  let plan = "";
  for (let i = 0; i < n; i++) {
    if (comp[2 * i] === comp[2 * i + 1]) return null;
    plan += comp[2 * i] < comp[2 * i + 1] ? "1" : "2";
  }
  return plan;
}

const n = data[0];
const p = [];
const q = [];
const d = [];
for (let i = 0; i < n; i++) {
  p.push(data[1 + 3 * i]);
  q.push(data[2 + 3 * i]);
  d.push(data[3 + 3 * i]);
}
const plan = planAnnouncements(p, q, d);
console.log(plan === null ? "NO" : "YES\n" + plan);
