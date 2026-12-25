const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 998244353;
const mul = (a, b) => (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;

function power(b, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) if (e % 2 === 1) r = mul(r, b);
  return r;
}

function expectedBill(a, wires) {
  const n = a.length;
  const near = Array.from({ length: n }, () => []);
  for (const [u, v] of wires) {
    near[u - 1].push(v - 1);
    near[v - 1].push(u - 1);
  }
  const parent = new Int32Array(n).fill(-1);
  const order = [0];
  for (let i = 0; i < n; i++) {
    const v = order[i];
    for (const u of near[v])
      if (u !== parent[v]) {
        parent[u] = v;
        order.push(u);
      }
  }
  const hundred = power(100, M - 2);
  const off = [];
  const on = [];
  for (const x of a) {
    const p = mul(x, hundred);
    off.push([(1 - p + M) % M, 0, 0]);
    on.push([p, p, p]);
  }
  for (let i = n - 1; i > 0; i--) {
    const c = order[i];
    const v = parent[c];
    const x = off[c];
    const y = on[c];
    for (let joined = 0; joined < 2; joined++) {
      const t = joined ? on[v] : off[v];
      const [w, s, q] = t;
      const W = (x[0] + y[0]) % M;
      const S = (x[1] + y[1] - joined * y[0] + M) % M;
      const Q = (x[2] + y[2] - joined * ((2 * y[1] - y[0] + M) % M) + M) % M;
      t[0] = mul(w, W);
      t[1] = (mul(s, W) + mul(w, S)) % M;
      t[2] = (mul(q, W) + mul((2 * s) % M, S) + mul(w, Q)) % M;
    }
  }
  return (off[0][2] + on[0][2]) % M;
}

const n = data[0];
const wires = [];
for (let i = n + 1; i + 1 < data.length; i += 2) wires.push([data[i], data[i + 1]]);
console.log(expectedBill(data.slice(1, n + 1), wires));
