const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// corridors[i] = [u, v]; stories[i] = [s1, a, b, s2, c, d]. Return one number for each story.
function firstMeetings(n, corridors, stories) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of corridors) {
    near[u].push(v);
    near[v].push(u);
  }
  const parent = new Int32Array(n + 1), depth = new Int32Array(n + 1), head = new Int32Array(n + 1).fill(1);
  const weight = new Int32Array(n + 1).fill(1), heavy = new Int32Array(n + 1), order = [1];
  for (let k = 0; k < order.length; k++) {
    const x = order[k];
    for (const y of near[x]) {
      if (y === parent[x]) continue;
      parent[y] = x;
      depth[y] = depth[x] + 1;
      order.push(y);
    }
  }
  for (let k = n - 1; k > 0; k--) {
    const x = order[k], p = parent[x];
    weight[p] += weight[x];
    if (heavy[p] === 0 || weight[x] > weight[heavy[p]]) heavy[p] = x;
  }
  for (let k = 1; k < n; k++) {
    const x = order[k];
    head[x] = heavy[parent[x]] === x ? head[parent[x]] : x;
  }
  const lca = (u, v) => {
    while (head[u] !== head[v]) {
      if (depth[head[u]] < depth[head[v]]) [u, v] = [v, u];
      u = parent[head[u]];
    }
    return depth[u] < depth[v] ? u : v;
  };
  const dist = (u, v) => depth[u] + depth[v] - 2 * depth[lca(u, v)];
  return stories.map(([s1, a, b, s2, c, d]) => {
    const first = dist(a, b), second = dist(c, d);
    const common = [lca(a, c), lca(a, d), lca(b, c), lca(b, d)].filter((x) => dist(a, x) + dist(x, b) === first && dist(c, x) + dist(x, d) === second);
    if (common.length === 0) return -1;
    let length = -1, x = 0, y = 0;
    for (const p of common) {
      for (const r of common) {
        if (dist(p, r) > length) [length, x, y] = [dist(p, r), p, r];
      }
    }
    if (dist(a, x) > dist(a, y)) [x, y] = [y, x];
    const thief = s1 + dist(a, x);
    if (dist(c, x) <= dist(c, y)) return thief === s2 + dist(c, x) ? 2 * thief : -1;
    const guard = s2 + dist(c, y);
    return Math.abs(thief - guard) <= length ? thief + guard + length : -1;
  });
}

const [n, q] = data;
const split = 2 + 2 * (n - 1);
const corridors = [];
for (let i = 2; i < split; i += 2) corridors.push([data[i], data[i + 1]]);
const stories = [];
for (let i = 0; i < q; i++) stories.push(data.slice(split + 6 * i, split + 6 * i + 6));
console.log(firstMeetings(n, corridors, stories).join("\n"));
