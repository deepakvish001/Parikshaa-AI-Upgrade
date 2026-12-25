const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const CELLS = 2000000;
const leftOf = new Int32Array(CELLS);
const rightOf = new Int32Array(CELLS);
const lenOf = new Int32Array(CELLS);
const pre = new Int32Array(CELLS);
const suf = new Int32Array(CELLS);
const bestRun = new Int32Array(CELLS);
let used = 0;
let seenSuf = 0;
let seenBest = 0;
function build(l, r) {
  const node = used++;
  lenOf[node] = r - l + 1;
  if (l < r) {
    const mid = (l + r) >> 1;
    leftOf[node] = build(l, mid);
    rightOf[node] = build(mid + 1, r);
  }
  return node;
}
function switchOn(old, l, r, at) {
  const node = used++;
  lenOf[node] = lenOf[old];
  if (l === r) {
    pre[node] = suf[node] = bestRun[node] = 1;
    return node;
  }
  const mid = (l + r) >> 1;
  let a = leftOf[old];
  let b = rightOf[old];
  if (at <= mid) a = switchOn(a, l, mid, at);
  else b = switchOn(b, mid + 1, r, at);
  leftOf[node] = a;
  rightOf[node] = b;
  pre[node] = pre[a] === lenOf[a] ? lenOf[a] + pre[b] : pre[a];
  suf[node] = suf[b] === lenOf[b] ? lenOf[b] + suf[a] : suf[b];
  bestRun[node] = Math.max(bestRun[a], bestRun[b], suf[a] + pre[b]);
  return node;
}
function collect(node, l, r, a, b) {
  if (b < l || r < a) return;
  if (a <= l && r <= b) {
    seenBest = Math.max(seenBest, bestRun[node], seenSuf + pre[node]);
    seenSuf = suf[node] === lenOf[node] ? lenOf[node] + seenSuf : suf[node];
    return;
  }
  const mid = (l + r) >> 1;
  collect(leftOf[node], l, mid, a, b);
  collect(rightOf[node], mid + 1, r, a, b);
}
// tunnels: [a, b] pairs. questions: [l, r, k] triples. Return one day for each question.
function firstDays(n, tunnels, questions) {
  const parent = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const when = new Int32Array(n + 1);
  for (let i = 0; i <= n; i++) parent[i] = i;
  for (let day = 1; day <= tunnels.length; day++) {
    let [a, b] = tunnels[day - 1];
    while (parent[a] !== a) a = parent[a];
    while (parent[b] !== b) b = parent[b];
    if (a === b) continue;
    if (size[a] < size[b]) [a, b] = [b, a];
    parent[b] = a;
    when[b] = day;
    size[a] += size[b];
  }
  const pairs = [];
  for (let i = 1; i < n; i++) {
    let x = i;
    let y = i + 1;
    let latest = 0;
    while (x !== y && (parent[x] !== x || parent[y] !== y)) {
      if (parent[x] === x || (parent[y] !== y && when[y] < when[x])) [x, y] = [y, x];
      latest = Math.max(latest, when[x]);
      x = parent[x];
    }
    if (x === y) pairs.push([latest, i]);
  }
  pairs.sort((u, v) => u[0] - v[0] || u[1] - v[1]);
  used = 0;
  const roots = [build(1, n - 1)];
  for (const [, i] of pairs) roots.push(switchOn(roots[roots.length - 1], 1, n - 1, i));
  return questions.map(([l, r, k]) => {
    const need = k - 1;
    if (need === 0) return 0;
    let low = 1;
    let high = pairs.length + 1;
    while (low < high) {
      const middle = (low + high) >> 1;
      seenSuf = seenBest = 0;
      collect(roots[middle], 1, n - 1, l, r - 1);
      if (seenBest >= need) high = middle;
      else low = middle + 1;
    }
    return low <= pairs.length ? pairs[low - 1][0] : -1;
  });
}

const [n, m, q] = data;
const tunnels = [];
for (let i = 0; i < m; i++) tunnels.push([data[3 + 2 * i], data[4 + 2 * i]]);
const questions = [];
for (let i = 0; i < q; i++) questions.push(data.slice(3 + 2 * m + 3 * i, 6 + 2 * m + 3 * i));
console.log(firstDays(n, tunnels, questions).join(" "));
