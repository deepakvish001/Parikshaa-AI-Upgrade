const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// g[0..n-1] gains, y[0..n-1] opening years; question i is l[i], r[i], year[i]. Return [ok, best] pairs.
function bestBlock(n, g, y, q, l, r, year) {
  const NEG = -1e18;
  const closed = [NEG, NEG, NEG, NEG];
  const L = new Int32Array(600005), R = new Int32Array(600005), S = [closed];
  const join = (a, b) => [
    Math.max(NEG, a[0] + b[0]),
    Math.max(a[1], a[0] + b[1]),
    Math.max(b[2], b[0] + a[2]),
    Math.max(a[3], b[3], a[2] + b[1]),
  ];
  function put(old, lo, hi, pos, x) {
    const node = S.length;
    S.push([x, x, x, x]);
    L[node] = L[old];
    R[node] = R[old];
    if (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (pos <= mid) L[node] = put(L[old], lo, mid, pos, x);
      else R[node] = put(R[old], mid + 1, hi, pos, x);
      S[node] = join(S[L[node]], S[R[node]]);
    }
    return node;
  }
  function read(node, lo, hi, first, last) {
    if (!node || (first <= lo && hi <= last)) return S[node];
    const mid = (lo + hi) >> 1;
    if (last <= mid) return read(L[node], lo, mid, first, last);
    if (first > mid) return read(R[node], mid + 1, hi, first, last);
    return join(read(L[node], lo, mid, first, last), read(R[node], mid + 1, hi, first, last));
  }
  const order = y.map((value, i) => [value, i]).sort((a, b) => a[0] - b[0]);
  const root = [0];
  for (let j = 0; j < n; j++) root.push(put(root[j], 1, n, order[j][1] + 1, g[order[j][1]]));
  const answers = [];
  for (let i = 0; i < q; i++) {
    let lo = 0, hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (order[mid][0] <= year[i]) lo = mid + 1;
      else hi = mid;
    }
    const best = read(root[lo], 1, n, l[i], r[i])[3];
    answers.push(best > NEG / 2 ? [1, best] : [0, 0]);
  }
  return answers;
}

const [n, q] = data;
const g = data.slice(2, 2 + n), y = data.slice(2 + n, 2 + 2 * n), l = [], r = [], year = [];
for (let at = 2 + 2 * n, i = 0; i < q; i++) {
  l.push(data[at++]);
  r.push(data[at++]);
  year.push(data[at++]);
}
console.log(bestBlock(n, g, y, q, l, r, year).map(([ok, best]) => (ok ? String(best) : "NONE")).join("\n"));
