const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// s is the row at minute 0, a the departures, (x[j], k[j]) the questions. Return the minutes.
function firstRoom(s, a, x, k) {
  const n = s.length;
  const q = x.length;
  const parent = new Int32Array(n + 2);
  const size = new Int32Array(n + 2).fill(1);
  const top = new Int32Array(n + 2).fill(-1);
  const open = new Uint8Array(n + 2);
  const left = new Int32Array(q).fill(-1);
  const right = new Int32Array(q).fill(-1);
  const dist = new Int32Array(q).fill(1);
  const answer = new Array(q).fill(-1);
  const find = (v) => {
    while (parent[v] !== v) {
      parent[v] = parent[parent[v]];
      v = parent[v];
    }
    return v;
  };
  const merge = (u, v) => {
    if (u < 0) return v;
    if (v < 0) return u;
    if (k[u] > k[v]) [u, v] = [v, u];
    right[u] = merge(right[u], v);
    if (left[u] < 0 || dist[left[u]] < dist[right[u]]) {
      const swap = left[u];
      left[u] = right[u];
      right[u] = swap;
    }
    dist[u] = right[u] < 0 ? 1 : dist[right[u]] + 1;
    return u;
  };
  const openStand = (v, t) => {
    open[v] = 1;
    let root = v;
    for (const side of [v - 1, v + 1]) {
      if (!open[side]) continue;
      let other = find(side);
      if (size[other] > size[root]) [root, other] = [other, root];
      parent[other] = root;
      size[root] += size[other];
      top[root] = merge(top[root], top[other]);
    }
    while (top[root] >= 0 && k[top[root]] <= size[root]) {
      answer[top[root]] = t;
      top[root] = merge(left[top[root]], right[top[root]]);
    }
  };
  for (let v = 0; v < n + 2; v++) parent[v] = v;
  for (let j = 0; j < q; j++) top[x[j]] = merge(top[x[j]], j);
  for (let v = 1; v <= n; v++) if (s[v - 1] === "0") openStand(v, 0);
  for (let t = 1; t <= a.length; t++) openStand(a[t - 1], t);
  return answer;
}

const [n, m, q] = data.slice(0, 3).map(Number);
const a = data.slice(4, 4 + m).map(Number);
const x = [];
const k = [];
for (let j = 0; j < q; j++) {
  x.push(Number(data[4 + m + 2 * j]));
  k.push(Number(data[5 + m + 2 * j]));
}
console.log(firstRoom(data[3], a, x, k).join(" "));
