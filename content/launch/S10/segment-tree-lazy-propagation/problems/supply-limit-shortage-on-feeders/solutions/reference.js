const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ops[i] is [type, l, r, v]. Return the answers of the type 2 operations.
function shortage(n, demand, ops) {
  const ordered = new Array(4 * n);
  const prefix = new Array(4 * n);
  const total = new Float64Array(4 * n);
  const tag = new Int32Array(4 * n).fill(-1);
  function build(node, lo, hi) {
    if (lo === hi) {
      ordered[node] = Int32Array.of(demand[lo - 1]);
    } else {
      const mid = (lo + hi) >> 1;
      build(2 * node, lo, mid);
      build(2 * node + 1, mid + 1, hi);
      const merged = new Int32Array(hi - lo + 1);
      merged.set(ordered[2 * node]);
      merged.set(ordered[2 * node + 1], mid - lo + 1);
      ordered[node] = merged.sort();
    }
    const running = new Float64Array(hi - lo + 2);
    for (let k = 0; k < ordered[node].length; k++) running[k + 1] = running[k] + ordered[node][k];
    prefix[node] = running;
  }
  function apply(node, v) {
    const items = ordered[node];
    let left = 0;
    let right = items.length;
    while (left < right) {
      const mid = (left + right) >> 1;
      if (items[mid] <= v) left = mid + 1;
      else right = mid;
    }
    total[node] = prefix[node][items.length] - prefix[node][left] - v * (items.length - left);
    tag[node] = v;
  }
  function push(node) {
    if (tag[node] >= 0) {
      apply(2 * node, tag[node]);
      apply(2 * node + 1, tag[node]);
      tag[node] = -1;
    }
  }
  function update(node, lo, hi, l, r, v) {
    if (l <= lo && hi <= r) {
      apply(node, v);
      return;
    }
    push(node);
    const mid = (lo + hi) >> 1;
    if (l <= mid) update(2 * node, lo, mid, l, r, v);
    if (r > mid) update(2 * node + 1, mid + 1, hi, l, r, v);
    total[node] = total[2 * node] + total[2 * node + 1];
  }
  function ask(node, lo, hi, l, r) {
    if (l <= lo && hi <= r) return total[node];
    push(node);
    const mid = (lo + hi) >> 1;
    let got = 0;
    if (l <= mid) got += ask(2 * node, lo, mid, l, r);
    if (r > mid) got += ask(2 * node + 1, mid + 1, hi, l, r);
    return got;
  }
  build(1, 1, n);
  const answers = [];
  for (const [kind, l, r, v] of ops) {
    if (kind === 1) update(1, 1, n, l, r, v);
    else answers.push(ask(1, 1, n, l, r));
  }
  return answers;
}

const n = data[0];
const q = data[1];
const demand = data.slice(2, n + 2);
let at = n + 2;
const ops = [];
for (let i = 0; i < q; i++) {
  const op = [data[at], data[at + 1], data[at + 2], 0];
  at += 3;
  if (op[0] === 1) op[3] = data[at++];
  ops.push(op);
}
console.log(shortage(n, demand, ops).join("\n"));
