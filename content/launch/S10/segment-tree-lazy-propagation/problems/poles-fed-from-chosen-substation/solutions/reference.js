const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ops holds [1, l, r, p] or [2, l, r], all 1-based. Return the answers of type 2.
function wireCost(n, pos, w, ops) {
  const x = new Float64Array(n + 1);
  const sw = new Float64Array(n + 1);
  const swx = new Float64Array(n + 1);
  const total = new Float64Array(4 * n);
  const tag = new Int32Array(4 * n);
  for (let i = 1; i <= n; i++) {
    x[i] = pos[i - 1];
    sw[i] = sw[i - 1] + w[i - 1];
    swx[i] = swx[i - 1] + w[i - 1] * pos[i - 1];
  }
  function apply(node, a, b, p) {
    const m = Math.min(Math.max(p, a - 1), b);
    const at = x[p];
    total[node] = at * (sw[m] - sw[a - 1]) - (swx[m] - swx[a - 1]) + (swx[b] - swx[m]) - at * (sw[b] - sw[m]);
    tag[node] = p;
  }
  function push(node, a, mid, b) {
    if (tag[node]) {
      apply(2 * node, a, mid, tag[node]);
      apply(2 * node + 1, mid + 1, b, tag[node]);
      tag[node] = 0;
    }
  }
  function update(node, a, b, l, r, p) {
    if (l <= a && b <= r) return apply(node, a, b, p);
    const mid = (a + b) >> 1;
    push(node, a, mid, b);
    if (l <= mid) update(2 * node, a, mid, l, r, p);
    if (r > mid) update(2 * node + 1, mid + 1, b, l, r, p);
    total[node] = total[2 * node] + total[2 * node + 1];
  }
  function query(node, a, b, l, r) {
    if (l <= a && b <= r) return total[node];
    const mid = (a + b) >> 1;
    push(node, a, mid, b);
    let res = 0;
    if (l <= mid) res = query(2 * node, a, mid, l, r);
    if (r > mid) res += query(2 * node + 1, mid + 1, b, l, r);
    return res;
  }
  apply(1, 1, n, 1);
  const out = [];
  for (const op of ops) {
    if (op[0] === 1) update(1, 1, n, op[1], op[2], op[3]);
    else out.push(query(1, 1, n, op[1], op[2]));
  }
  return out;
}

const n = data[0], q = data[1];
const pos = data.slice(2, 2 + n);
const w = data.slice(2 + n, 2 + 2 * n);
const ops = [];
let at = 2 + 2 * n;
for (let i = 0; i < q; i++) {
  const size = data[at] === 1 ? 4 : 3;
  ops.push(data.slice(at, at + size));
  at += size;
}
console.log(wireCost(n, pos, w, ops).join("\n"));
