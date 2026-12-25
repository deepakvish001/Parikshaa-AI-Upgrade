const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function below(sums, value) {
  let low = 0;
  let high = sums.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (sums[mid] < value) low = mid + 1;
    else high = mid;
  }
  return low;
}

function pairsOf(items, middle) {
  items.sort((x, y) => x[0] - y[0]);
  const sums = Float64Array.from(items, (it) => it[1]).sort();
  const tree = new Int32Array(items.length + 1);
  let found = 0;
  for (let k = 0; k < items.length; k++) {
    const [most, sum] = items[k];
    let smaller = 0;
    for (let i = below(sums, 2 * most + middle - sum + 1); i > 0; i &= i - 1) smaller += tree[i];
    found += k - smaller;
    for (let i = below(sums, sum) + 1; i <= items.length; i += i & -i) tree[i]++;
  }
  return found;
}

// w[i] is the weight of bead i + 1; links holds pairs [u, v]. Return the count.
function balancedPaths(n, w, links) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of links) {
    near[u].push(v);
    near[v].push(u);
  }
  const removed = new Uint8Array(n + 1);
  const parent = new Int32Array(n + 1);
  const size = new Int32Array(n + 1);
  let answer = 0;
  const todo = [1];
  while (todo.length) {
    const start = todo.pop();
    parent[start] = 0;
    const order = [start];
    for (let i = 0; i < order.length; i++) {
      const v = order[i];
      for (const x of near[v])
        if (x !== parent[v] && !removed[x]) {
          parent[x] = v;
          order.push(x);
        }
    }
    for (const v of order) size[v] = 1;
    let middle = 0;
    for (let i = order.length - 1; i >= 0; i--) {
      const v = order[i];
      if (!middle && 2 * size[v] >= order.length) middle = v;
      if (parent[v]) size[parent[v]] += size[v];
    }
    removed[middle] = 1;
    const own = w[middle - 1];
    const everything = [[own, own]];
    for (const first of near[middle]) {
      if (removed[first]) continue;
      const branch = [[first, middle, Math.max(own, w[first - 1]), own + w[first - 1]]];
      for (let i = 0; i < branch.length; i++) {
        const [v, up, most, total] = branch[i];
        for (const x of near[v])
          if (x !== up && !removed[x]) branch.push([x, v, Math.max(most, w[x - 1]), total + w[x - 1]]);
      }
      const items = branch.map((b) => [b[2], b[3]]);
      for (const it of items) everything.push(it);
      answer -= pairsOf(items, own);
      todo.push(first);
    }
    answer += pairsOf(everything, own);
  }
  return answer;
}

const n = data[0];
const w = data.slice(1, n + 1);
const links = [];
for (let i = n + 1; i + 1 < data.length; i += 2) links.push([data[i], data[i + 1]]);
console.log(balancedPaths(n, w, links));
