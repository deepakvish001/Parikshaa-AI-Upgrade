const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Bird i stays from a[i] to b[i] (over the new year if b[i] < a[i]). Return the ways modulo 1000000007.
function countRingings(n, D, a, b) {
  const pieces = [];
  for (let i = 0; i < n; i++) {
    if (a[i] <= b[i]) pieces.push([a[i], b[i], i]);
    else pieces.push([a[i], D, i], [1, b[i], i]);
  }
  pieces.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  const parent = Array.from({ length: n }, (_, i) => i);
  const flip = new Array(n).fill(0);
  const find = (x) => {
    let parity = 0;
    while (parent[x] !== x) {
      if (parent[parent[x]] !== parent[x]) {
        flip[x] ^= flip[parent[x]];
        parent[x] = parent[parent[x]];
      }
      parity ^= flip[x];
      x = parent[x];
    }
    return [x, parity];
  };
  let groups = n;
  let present = [];
  for (const [start, end, bird] of pieces) {
    present = present.filter((p) => p[0] >= start);
    if (present.length >= 2) return 0;
    if (present.length) {
      const [u, pu] = find(bird);
      const [v, pv] = find(present[0][1]);
      if (u !== v) {
        parent[u] = v;
        flip[u] = pu ^ pv ^ 1;
        groups--;
      } else if (pu === pv) return 0;
    }
    present.push([end, bird]);
  }
  let ways = 1;
  for (let i = 0; i < groups; i++) ways = (ways * 2) % 1000000007;
  return ways;
}

const n = data[0], D = data[1];
const a = [], b = [];
for (let i = 0; i < n; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
console.log(countRingings(n, D, a, b));
