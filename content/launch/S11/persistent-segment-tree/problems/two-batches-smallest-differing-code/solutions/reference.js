const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0..n-1] are the codes; comparison i is l1[i], r1[i], l2[i], r2[i]. Return [code, first, second] for each.
function firstDifference(n, a, q, l1, r1, l2, r2) {
  const SIZE = 750005;
  const L = new Int32Array(SIZE), R = new Int32Array(SIZE), num = new Int32Array(SIZE), mark = new Float64Array(SIZE);
  let used = 1;
  function put(old, lo, hi, pos, w) {
    const node = used++;
    L[node] = L[old];
    R[node] = R[old];
    num[node] = num[old] + 1;
    mark[node] = mark[old] + w;
    if (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (pos <= mid) L[node] = put(L[old], lo, mid, pos, w);
      else R[node] = put(R[old], mid + 1, hi, pos, w);
    }
    return node;
  }
  const codes = [...new Set(a)].sort((x, y) => x - y);
  const rank = new Map(codes.map((code, i) => [code, i]));
  const weight = codes.map(() => 1 + Math.floor(Math.random() * 2147483647));
  const top = codes.length - 1, root = [0];
  for (let i = 0; i < n; i++) {
    const pos = rank.get(a[i]);
    root.push(put(root[i], 0, top, pos, weight[pos]));
  }
  const answers = [];
  for (let i = 0; i < q; i++) {
    let p = root[r1[i]], o = root[l1[i] - 1], s = root[r2[i]], t = root[l2[i] - 1];
    if (num[p] - num[o] === num[s] - num[t] && mark[p] - mark[o] === mark[s] - mark[t]) {
      answers.push([-1, 0, 0]);
      continue;
    }
    let lo = 0, hi = top;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      const x = L[p], y = L[o], z = L[s], w = L[t];
      if (num[x] - num[y] !== num[z] - num[w] || mark[x] - mark[y] !== mark[z] - mark[w]) {
        [p, o, s, t] = [x, y, z, w];
        hi = mid;
      } else {
        [p, o, s, t] = [R[p], R[o], R[s], R[t]];
        lo = mid + 1;
      }
    }
    answers.push([codes[lo], num[p] - num[o], num[s] - num[t]]);
  }
  return answers;
}

const [n, q] = data;
const a = data.slice(2, 2 + n), l1 = [], r1 = [], l2 = [], r2 = [];
for (let at = 2 + n, i = 0; i < q; i++) {
  l1.push(data[at++]);
  r1.push(data[at++]);
  l2.push(data[at++]);
  r2.push(data[at++]);
}
console.log(firstDifference(n, a, q, l1, r1, l2, r2).map((row) => (row[0] < 0 ? "-1" : row.join(" "))).join("\n"));
