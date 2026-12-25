const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cord i joins u[i] and v[i] and earns w[i]. Return the largest total earning.
function bestCords(n, u, v, w) {
  const parent = new Int32Array(n + 1), colour = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1);
  const ring = new Uint8Array(n + 1);
  for (let i = 0; i <= n; i++) parent[i] = i;
  let side = 0;
  const root = (x) => {
    side = 0;
    while (parent[x] !== x) {
      side ^= colour[x];
      x = parent[x];
    }
    return x;
  };
  const order = u.map((_, i) => i).sort((i, j) => w[j] - w[i]);
  let total = 0;
  for (const i of order) {
    let a = root(u[i]);
    const pa = side;
    let b = root(v[i]);
    const pb = side;
    if (a === b) {
      if (ring[a] || pa !== pb) continue;
      ring[a] = 1;
    } else {
      if (ring[a] && ring[b]) continue;
      if (size[a] < size[b]) [a, b] = [b, a];
      parent[b] = a;
      colour[b] = pa ^ pb ^ 1;
      size[a] += size[b];
      ring[a] |= ring[b];
    }
    total += w[i];
  }
  return total;
}

const [n, m] = data;
const u = [], v = [], w = [];
for (let i = 0; i < m; i++) {
  u.push(data[2 + 3 * i]);
  v.push(data[3 + 3 * i]);
  w.push(data[4 + 3 * i]);
}
console.log(bestCords(n, u, v, w));
