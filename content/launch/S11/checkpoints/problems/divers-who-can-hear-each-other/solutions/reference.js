const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countPartners(n, a, b, r) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < a.length; i++) {
    near[a[i]].push(b[i]);
    near[b[i]].push(a[i]);
  }
  const reach = [0, ...r];
  const removed = new Uint8Array(n + 1);
  const parent = new Int32Array(n + 1);
  const size = new Int32Array(n + 1);
  const dist = new Int32Array(n + 1);
  const result = new Array(n + 1).fill(0);
  const tree = new Int32Array(n + 2);
  const process = (nodes, sign) => {
    const kept = nodes.filter((v) => reach[v] >= dist[v]);
    let top = 0;
    for (const v of kept) top = Math.max(top, dist[v] + 1);
    const waiting = kept.slice().sort((x, y) => reach[y] - dist[y] - (reach[x] - dist[x]));
    kept.sort((x, y) => dist[y] - dist[x]);
    tree.fill(0, 0, top + 1);
    let p = 0;
    for (const v of kept) {
      while (p < waiting.length && reach[waiting[p]] - dist[waiting[p]] >= dist[v]) {
        for (let i = dist[waiting[p]] + 1; i <= top; i += i & -i) tree[i]++;
        p++;
      }
      let got = 0;
      for (let i = Math.min(reach[v] - dist[v] + 1, top); i > 0; i -= i & -i) got += tree[i];
      result[v] += sign * got;
    }
  };
  const entries = [1];
  while (entries.length) {
    const start = entries.pop();
    parent[start] = 0;
    const order = [start];
    for (let i = 0; i < order.length; i++) {
      const x = order[i];
      for (const y of near[x]) {
        if (y !== parent[x] && !removed[y]) {
          parent[y] = x;
          order.push(y);
        }
      }
    }
    for (const x of order) size[x] = 1;
    let middle = 0;
    for (let i = order.length - 1; i >= 0; i--) {
      const x = order[i];
      if (middle === 0 && 2 * size[x] >= order.length) middle = x;
      if (parent[x]) size[parent[x]] += size[x];
    }
    removed[middle] = 1;
    dist[middle] = 0;
    const everything = [middle];
    for (const first of near[middle]) {
      if (removed[first]) continue;
      const branch = [first];
      parent[first] = middle;
      dist[first] = 1;
      for (let i = 0; i < branch.length; i++) {
        const x = branch[i];
        for (const y of near[x]) {
          if (y !== parent[x] && !removed[y]) {
            parent[y] = x;
            dist[y] = dist[x] + 1;
            branch.push(y);
          }
        }
      }
      process(branch, -1);
      for (const v of branch) everything.push(v);
      entries.push(first);
    }
    process(everything, 1);
    result[middle]--;
  }
  return result.slice(1);
}

const n = data[0];
const r = data.slice(1, n + 1);
const a = [];
const b = [];
for (let i = n + 1; i + 1 < data.length; i += 2) {
  a.push(data[i]);
  b.push(data[i + 1]);
}
console.log(countPartners(n, a, b, r).join(" "));
