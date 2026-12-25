const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// north i costs nr[i] or nb[i], south j costs sr[j] or sb[j]; crossing k fines c[k] for equal colours.
function cheapestAwnings(p, q, nr, nb, sr, sb, a, b, c) {
  const sink = p + q + 1;
  const head = Array.from({ length: sink + 1 }, () => []);
  const to = [], cap = [];
  const join = (x, y, forward, backward) => {
    head[x].push(to.length);
    to.push(y);
    cap.push(forward);
    head[y].push(to.length);
    to.push(x);
    cap.push(backward);
  };
  for (let i = 0; i < p; i++) {
    join(0, i + 1, nb[i], 0);
    join(i + 1, sink, nr[i], 0);
  }
  for (let j = 0; j < q; j++) {
    join(0, p + j + 1, sr[j], 0);
    join(p + j + 1, sink, sb[j], 0);
  }
  for (let k = 0; k < a.length; k++) join(a[k], p + b[k], c[k], c[k]);
  const level = new Int32Array(sink + 1), at = new Int32Array(sink + 1);
  const push = (x, limit) => {
    if (x === sink) return limit;
    for (; at[x] < head[x].length; at[x]++) {
      const e = head[x][at[x]], y = to[e];
      if (cap[e] > 0 && level[y] === level[x] + 1) {
        const got = push(y, Math.min(limit, cap[e]));
        if (got > 0) {
          cap[e] -= got;
          cap[e ^ 1] += got;
          return got;
        }
      }
    }
    return 0;
  };
  let total = 0;
  while (true) {
    level.fill(-1);
    level[0] = 0;
    const order = [0];
    for (let i = 0; i < order.length; i++) {
      const x = order[i];
      for (const e of head[x])
        if (cap[e] > 0 && level[to[e]] < 0) {
          level[to[e]] = level[x] + 1;
          order.push(to[e]);
        }
    }
    if (level[sink] < 0) return total;
    at.fill(0);
    for (let got = push(0, Infinity); got > 0; got = push(0, Infinity)) total += got;
  }
}

const p = data[0], q = data[1];
const cut = (from, count) => data.slice(from, from + count);
const rest = data.slice(3 + 2 * p + 2 * q);
const a = [], b = [], c = [];
for (let k = 0; k < data[2]; k++) {
  a.push(rest[3 * k]);
  b.push(rest[3 * k + 1]);
  c.push(rest[3 * k + 2]);
}
console.log(cheapestAwnings(p, q, cut(3, p), cut(3 + p, p), cut(3 + 2 * p, q), cut(3 + 2 * p + q, q), a, b, c));
