const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// s[1..n] serials, p[2..n] parents; question i is locked as x[i], y[i]. Return the answers.
function missingSerial(n, t, s, p, q, x, y) {
  const L = new Int32Array(500005), R = new Int32Array(500005), low = new Int32Array(500005);
  let used = 1;
  function put(old, lo, hi, pos, value) {
    const node = used++;
    L[node] = L[old];
    R[node] = R[old];
    if (lo === hi) {
      low[node] = value;
      return node;
    }
    const mid = (lo + hi) >> 1;
    if (pos <= mid) L[node] = put(L[old], lo, mid, pos, value);
    else R[node] = put(R[old], mid + 1, hi, pos, value);
    low[node] = Math.min(low[L[node]], low[R[node]]);
    return node;
  }
  const top = n + 1;
  const children = Array.from({ length: n + 1 }, () => []);
  const mentions = Array.from({ length: n + 1 }, () => []);
  for (let i = 2; i <= n; i++) children[p[i]].push(i);
  const root = new Int32Array(n + 1), depth = new Int32Array(n + 1), todo = [1];
  while (todo.length) {
    const v = todo.pop();
    if (v < 0) {
      mentions[s[-v]].pop();
      continue;
    }
    depth[v] = depth[p[v]] + 1;
    const seen = mentions[s[v]];
    seen.push(depth[v]);
    root[v] = root[p[v]];
    if (seen.length >= t) root[v] = put(root[p[v]], 1, top, s[v], seen[seen.length - t]);
    todo.push(-v);
    for (const child of children[v]) todo.push(child);
  }
  const answers = [];
  let last = 0;
  for (let i = 0; i < q; i++) {
    const v = x[i] ^ last, m = y[i] ^ last;
    const limit = depth[v] - m + 1;
    let node = root[v], lo = 1, hi = top;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (low[L[node]] < limit) {
        node = L[node];
        hi = mid;
      } else {
        node = R[node];
        lo = mid + 1;
      }
    }
    last = lo;
    answers.push(lo);
  }
  return answers;
}

const [n, q, t] = data;
const s = [0, ...data.slice(3, 3 + n)], p = [0, 0, ...data.slice(3 + n, 2 + 2 * n)];
const x = [], y = [];
for (let at = 2 + 2 * n, i = 0; i < q; i++) {
  x.push(data[at++]);
  y.push(data[at++]);
}
console.log(missingSerial(n, t, s, p, q, x, y).join("\n"));
