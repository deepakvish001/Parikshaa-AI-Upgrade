const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ops[i] is [type, l, r, x]. Return the answers of the type 3 operations.
function hottest(n, rate, temp, fan, ops) {
  const best = Array.from({ length: 4 * n }, () => [-Infinity, -Infinity, -Infinity]);
  const tag = new Array(4 * n).fill(null);
  function pull(node) {
    for (let k = 0; k < 3; k++) best[node][k] = Math.max(best[2 * node][k], best[2 * node + 1][k]);
  }
  function build(node, lo, hi) {
    if (lo === hi) {
      best[node][fan[lo - 1]] = temp[lo - 1];
      return;
    }
    const mid = (lo + hi) >> 1;
    build(2 * node, lo, mid);
    build(2 * node + 1, mid + 1, hi);
    pull(node);
  }
  function apply(node, move) {
    const now = [-Infinity, -Infinity, -Infinity];
    for (let k = 0; k < 3; k++) now[move[k]] = Math.max(now[move[k]], best[node][k] + move[3 + k]);
    best[node] = now;
    const first = tag[node];
    if (first === null) {
      tag[node] = move;
    } else {
      const [a, b, c, x, y, z] = first;
      tag[node] = [move[a], move[b], move[c], x + move[3 + a], y + move[3 + b], z + move[3 + c]];
    }
  }
  function push(node) {
    if (tag[node] !== null) {
      apply(2 * node, tag[node]);
      apply(2 * node + 1, tag[node]);
      tag[node] = null;
    }
  }
  function update(node, lo, hi, l, r, move) {
    if (l <= lo && hi <= r) {
      apply(node, move);
      return;
    }
    push(node);
    const mid = (lo + hi) >> 1;
    if (l <= mid) update(2 * node, lo, mid, l, r, move);
    if (r > mid) update(2 * node + 1, mid + 1, hi, l, r, move);
    pull(node);
  }
  function ask(node, lo, hi, l, r) {
    if (l <= lo && hi <= r) return Math.max(...best[node]);
    push(node);
    const mid = (lo + hi) >> 1;
    let got = -Infinity;
    if (l <= mid) got = ask(2 * node, lo, mid, l, r);
    if (r > mid) got = Math.max(got, ask(2 * node + 1, mid + 1, hi, l, r));
    return got;
  }
  build(1, 1, n);
  const answers = [];
  for (const [kind, l, r, x] of ops) {
    if (kind === 3) answers.push(ask(1, 1, n, l, r));
    else if (kind === 1) update(1, 1, n, l, r, [0, 1, 2, rate[0] * x, rate[1] * x, rate[2] * x]);
    else update(1, 1, n, l, r, [x, x, x, 0, 0, 0]);
  }
  return answers;
}

const n = data[0];
const q = data[1];
const rate = data.slice(2, 5);
const temp = data.slice(5, n + 5);
const fan = data.slice(n + 5, 2 * n + 5);
let at = 2 * n + 5;
const ops = [];
for (let i = 0; i < q; i++) {
  const op = [data[at], data[at + 1], data[at + 2], 0];
  at += 3;
  if (op[0] !== 3) op[3] = data[at++];
  ops.push(op);
}
console.log(hottest(n, rate, temp, fan, ops).join("\n"));
