const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// left[v] and right[v] are the next stations (0 for none). Return one answer per query.
function closedHeights(n, left, right, queries) {
  const depth = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const v = order[i];
    for (const c of [left[v], right[v]]) {
      if (!c) continue;
      depth[c] = depth[v] + 1;
      order.push(c);
    }
  }
  const deep = depth.slice();
  for (let i = n - 1; i >= 0; i--) {
    const v = order[i];
    for (const c of [left[v], right[v]]) {
      if (c && deep[c] > deep[v]) deep[v] = deep[c];
    }
  }
  const first = new Int32Array(n);
  const second = new Int32Array(n);
  for (let d = 0; d < n; d++) first[d] = second[d] = d - 1;
  for (const v of order) {
    const d = depth[v];
    const r = deep[v];
    if (r > first[d]) {
      second[d] = first[d];
      first[d] = r;
    } else if (r > second[d]) {
      second[d] = r;
    }
  }
  return queries.map((x) => (deep[x] === first[depth[x]] ? second[depth[x]] : first[depth[x]]));
}

const n = data[0];
const left = new Int32Array(n + 1);
const right = new Int32Array(n + 1);
for (let v = 1; v <= n; v++) {
  left[v] = data[2 * v];
  right[v] = data[2 * v + 1];
}
console.log(closedHeights(n, left, right, data.slice(2 + 2 * n)).join("\n"));
