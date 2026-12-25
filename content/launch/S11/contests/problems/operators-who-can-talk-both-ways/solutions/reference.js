const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// items are range * 2^20 + depth, in a Float64Array
function countPairs(items, bit) {
  items.sort();
  let size = 1;
  for (const x of items) size = Math.max(size, (x % 1048576) + 1);
  bit.fill(0, 0, size + 1);
  let total = 0;
  for (let i = items.length - 1; i >= 0; i--) {
    const d = items[i] % 1048576;
    const reach = (items[i] - d) / 1048576;
    for (let k = Math.min(reach - d + 1, size); k > 0; k -= k & -k) total += bit[k];
    for (let k = d + 1; k <= size; k += k & -k) bit[k]++;
  }
  return total;
}

// r[1..n] are the ranges, edges the tunnels. Return the number of pairs.
function talkingPairs(n, r, edges) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of edges) {
    near[a].push(b);
    near[b].push(a);
  }
  const gone = new Uint8Array(n + 1);
  const up = new Int32Array(n + 1), size = new Int32Array(n + 1), depth = new Int32Array(n + 1);
  const bit = new Int32Array(n + 3);
  const todo = [1];
  let pairs = 0;
  const collect = (start, from) => {
    const order = [start];
    up[start] = from;
    for (let i = 0; i < order.length; i++) {
      const v = order[i];
      for (const u of near[v])
        if (u !== up[v] && !gone[u]) {
          up[u] = v;
          order.push(u);
        }
    }
    return order;
  };
  while (todo.length) {
    const root = todo.pop();
    const order = collect(root, 0);
    for (const v of order) size[v] = 1;
    let centre = root;
    for (let i = order.length - 1; i >= 0; i--) {
      const v = order[i];
      if (2 * size[v] >= order.length) {
        centre = v;
        break;
      }
      size[up[v]] += size[v];
    }
    gone[centre] = 1;
    const items = [r[centre] * 1048576];
    for (const start of near[centre]) {
      if (gone[start]) continue;
      todo.push(start);
      const branch = [];
      for (const v of collect(start, centre)) {
        depth[v] = v === start ? 1 : depth[up[v]] + 1;
        if (r[v] >= depth[v]) branch.push(r[v] * 1048576 + depth[v]);
      }
      for (const x of branch) items.push(x);
      pairs -= countPairs(Float64Array.from(branch), bit);
    }
    pairs += countPairs(Float64Array.from(items), bit);
  }
  return pairs;
}

const n = data[0];
const r = [0, ...data.slice(1, n + 1)];
const edges = [];
for (let i = n + 1; i + 1 < data.length; i += 2) edges.push([data[i], data[i + 1]]);
console.log(String(talkingPairs(n, r, edges)));
