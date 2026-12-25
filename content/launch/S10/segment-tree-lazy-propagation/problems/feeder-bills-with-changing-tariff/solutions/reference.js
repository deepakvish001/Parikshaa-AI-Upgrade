const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ops holds [1, l, r, v], [2, c], [3, h] or [4, l, r]. Return the amounts of type 4.
function dueBills(n, power, ops) {
  const size = 4 * n;
  const base = new Float64Array(size), load = new Float64Array(size);
  const tag = new Array(size).fill(null);
  function pull(v) {
    base[v] = base[2 * v] + base[2 * v + 1];
    load[v] = load[2 * v] + load[2 * v + 1];
  }
  function build(v, lo, hi) {
    if (lo === hi) {
      load[v] = power[lo];
      return;
    }
    const mid = (lo + hi) >> 1;
    build(2 * v, lo, mid);
    build(2 * v + 1, mid + 1, hi);
    pull(v);
  }
  function apply(v, len, t) {
    const [k, a, b, m, s] = t;
    base[v] = k * base[v] + a * load[v] + b * len;
    load[v] = m * load[v] + s * len;
    if (tag[v] === null) {
      tag[v] = t;
    } else {
      const [k0, a0, b0, m0, s0] = tag[v];
      tag[v] = [k * k0, k * a0 + a * m0, k * b0 + a * s0 + b, m * m0, m * s0 + s];
    }
  }
  function push(v, lo, mid, hi) {
    if (tag[v] === null) return;
    apply(2 * v, mid - lo + 1, tag[v]);
    apply(2 * v + 1, hi - mid, tag[v]);
    tag[v] = null;
  }
  function update(v, lo, hi, l, r, t) {
    if (l <= lo && hi <= r) return apply(v, hi - lo + 1, t);
    const mid = (lo + hi) >> 1;
    push(v, lo, mid, hi);
    if (l <= mid) update(2 * v, lo, mid, l, r, t);
    if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, t);
    pull(v);
  }
  function query(v, lo, hi, l, r, paid) {
    if (l <= lo && hi <= r) return base[v] + load[v] * paid;
    const mid = (lo + hi) >> 1;
    push(v, lo, mid, hi);
    let res = 0;
    if (l <= mid) res = query(2 * v, lo, mid, l, r, paid);
    if (r > mid) res += query(2 * v + 1, mid + 1, hi, l, r, paid);
    return res;
  }
  build(1, 0, n - 1);
  let tariff = 1, paid = 0;
  const out = [];
  for (const op of ops) {
    if (op[0] === 1) {
      const v = op[3];
      update(1, 0, n - 1, op[1] - 1, op[2] - 1, [1, paid, -v * paid, 0, v]);
    } else if (op[0] === 2) {
      tariff = op[1];
    } else if (op[0] === 3) {
      paid += tariff * op[1];
    } else {
      out.push(query(1, 0, n - 1, op[1] - 1, op[2] - 1, paid));
      update(1, 0, n - 1, op[1] - 1, op[2] - 1, [0, -paid, 0, 1, 0]);
    }
  }
  return out;
}

const n = data[0], q = data[1];
const power = data.slice(2, 2 + n);
let at = 2 + n;
const ops = [];
for (let i = 0; i < q; i++) {
  const kind = data[at];
  const len = kind === 1 ? 4 : kind === 4 ? 3 : 2;
  ops.push(data.slice(at, at + len));
  at += len;
}
console.log(dueBills(n, power, ops).join("\n"));
