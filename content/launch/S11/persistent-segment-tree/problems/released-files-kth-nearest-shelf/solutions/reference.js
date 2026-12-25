const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// y[0..n-1] are the years; visitor i is p[i], year[i], k[i]. Return the reaches.
function walkDistance(n, y, q, p, year, k) {
  const L = new Int32Array(800005), R = new Int32Array(800005), num = new Int32Array(800005);
  let used = 1;
  function put(old, lo, hi, pos) {
    const node = used++;
    L[node] = L[old];
    R[node] = R[old];
    num[node] = num[old] + 1;
    if (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (pos <= mid) L[node] = put(L[old], lo, mid, pos);
      else R[node] = put(R[old], mid + 1, hi, pos);
    }
    return node;
  }
  function upto(node, end) {
    if (end >= n) return num[node];
    if (end <= 0) return 0;
    let lo = 1, hi = n, found = 0;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (end <= mid) {
        node = L[node];
        hi = mid;
      } else {
        found += num[L[node]];
        node = R[node];
        lo = mid + 1;
      }
    }
    return found + num[node];
  }
  const order = y.map((v, i) => [v, i + 1]).sort((a, b) => a[0] - b[0]);
  const root = [0];
  for (let i = 0; i < n; i++) root.push(put(root[i], 1, n, order[i][1]));
  const answers = [];
  for (let i = 0; i < q; i++) {
    let lo = 0, hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (order[mid][0] <= year[i]) lo = mid + 1;
      else hi = mid;
    }
    const version = root[lo];
    if (num[version] < k[i]) {
      answers.push(-1);
      continue;
    }
    let low = 0, high = n - 1;
    while (low < high) {
      const d = (low + high) >> 1;
      if (upto(version, p[i] + d) - upto(version, p[i] - d - 1) >= k[i]) high = d;
      else low = d + 1;
    }
    answers.push(low);
  }
  return answers;
}

const [n, q] = data;
const y = data.slice(2, 2 + n), p = [], year = [], k = [];
for (let at = 2 + n, i = 0; i < q; i++) {
  p.push(data[at++]);
  year.push(data[at++]);
  k.push(data[at++]);
}
console.log(walkDistance(n, y, q, p, year, k).join("\n"));
