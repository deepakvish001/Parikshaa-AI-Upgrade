const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0..n-1] are the pages; question i is l[i], r[i] (from 1), u[i], d[i]. Return [T, cost] for each.
function bestThickness(n, a, q, l, r, u, d) {
  const TOP = 1000000, SIZE = 900005;
  const L = new Int32Array(SIZE), R = new Int32Array(SIZE), num = new Int32Array(SIZE), total = new Float64Array(SIZE);
  let used = 1;
  function put(old, lo, hi, x) {
    const node = used++;
    L[node] = L[old];
    R[node] = R[old];
    num[node] = num[old] + 1;
    total[node] = total[old] + x;
    if (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (x <= mid) L[node] = put(L[old], lo, mid, x);
      else R[node] = put(R[old], mid + 1, hi, x);
    }
    return node;
  }
  const root = [0];
  for (let i = 0; i < n; i++) root.push(put(root[i], 1, TOP, a[i]));
  const answers = [];
  for (let i = 0; i < q; i++) {
    let high = root[r[i]], low = root[l[i] - 1];
    const size = r[i] - l[i] + 1, whole = total[high] - total[low];
    let k = Math.ceil((d[i] * size) / (u[i] + d[i]));
    let count = 0, add = 0, lo = 1, hi = TOP;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      const here = num[L[high]] - num[L[low]];
      if (k <= here) {
        high = L[high];
        low = L[low];
        hi = mid;
      } else {
        k -= here;
        count += here;
        add += total[L[high]] - total[L[low]];
        high = R[high];
        low = R[low];
        lo = mid + 1;
      }
    }
    const same = num[high] - num[low];
    count += same;
    add += same * lo;
    answers.push([lo, u[i] * (lo * count - add) + d[i] * (whole - add - lo * (size - count))]);
  }
  return answers;
}

const [n, q] = data;
const a = data.slice(2, 2 + n), l = [], r = [], u = [], d = [];
for (let at = 2 + n, i = 0; i < q; i++) {
  l.push(data[at++]);
  r.push(data[at++]);
  u.push(data[at++]);
  d.push(data[at++]);
}
console.log(bestThickness(n, a, q, l, r, u, d).map((row) => row.join(" ")).join("\n"));
