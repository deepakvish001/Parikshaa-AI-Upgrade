const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leafBlock(x, m) {
  const r = x % m;
  const pre = new Array(m).fill(0);
  pre[r] = 1;
  return { exact: r === 0 ? 1 : 0, total: r, pre, suf: pre.slice() };
}

function emptyBlock(m) {
  return { exact: 0, total: 0, pre: new Array(m).fill(0), suf: new Array(m).fill(0) };
}

function join(f, g, m) {
  const c = emptyBlock(m);
  c.total = (f.total + g.total) % m;
  c.exact = f.exact + g.exact;
  for (let r = 0; r < m; r++) {
    c.exact += f.suf[r] * g.pre[(m - r) % m];
    c.pre[r] = f.pre[r] + g.pre[(r - f.total + m) % m];
    c.suf[r] = g.suf[r] + f.suf[(r - g.total + m) % m];
  }
  return c;
}
// events: array of [type, a, b]. Return the answers of type 2.
function couponStretches(m, units, events) {
  const n = units.length;
  let size = 1;
  while (size < n) size *= 2;
  const tree = new Array(2 * size).fill(emptyBlock(m));
  for (let i = 0; i < n; i++) tree[size + i] = leafBlock(units[i], m);
  for (let v = size - 1; v > 0; v--) tree[v] = join(tree[2 * v], tree[2 * v + 1], m);
  const answers = [];
  for (const [kind, x, y] of events) {
    if (kind === 1) {
      let v = size + x - 1;
      tree[v] = leafBlock(y, m);
      for (v >>= 1; v > 0; v >>= 1) tree[v] = join(tree[2 * v], tree[2 * v + 1], m);
      continue;
    }
    const left = [];
    const right = [];
    for (let lo = size + x - 1, hi = size + y; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) left.push(lo++);
      if (hi & 1) right.push(--hi);
    }
    let acc = emptyBlock(m);
    for (const v of left.concat(right.reverse())) acc = join(acc, tree[v], m);
    answers.push(acc.exact);
  }
  return answers;
}

const [n, q, m] = data;
const units = data.slice(3, 3 + n);
const events = [];
for (let i = 0; i < q; i++) events.push(data.slice(3 + n + 3 * i, 6 + n + 3 * i));
console.log(couponStretches(m, units, events).join("\n"));
