const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0..n-1] are the reader numbers; question i is l[i], k[i]. Return the slip numbers.
function regularSlip(n, a, q, l, k) {
  const L = new Int32Array(1400005), R = new Int32Array(1400005), num = new Int32Array(1400005);
  let used = 1;
  function add(old, lo, hi, pos, step) {
    const node = used++;
    L[node] = L[old];
    R[node] = R[old];
    num[node] = num[old] + step;
    if (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (pos <= mid) L[node] = add(L[old], lo, mid, pos, step);
      else R[node] = add(R[old], mid + 1, hi, pos, step);
    }
    return node;
  }
  const after = new Int32Array(n + 2), seen = new Int32Array(n + 1), root = new Int32Array(n + 2);
  for (let i = n; i >= 1; i--) {
    const reader = a[i - 1];
    const second = seen[reader];
    after[i] = second;
    seen[reader] = i;
    let version = root[i + 1];
    if (second) {
      version = add(version, 1, n, second, 1);
      if (after[second]) version = add(version, 1, n, after[second], -1);
    }
    root[i] = version;
  }
  const answers = [];
  for (let i = 0; i < q; i++) {
    let node = root[l[i]], need = k[i];
    if (num[node] < need) {
      answers.push(-1);
      continue;
    }
    let lo = 1, hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1, here = num[L[node]];
      if (need <= here) {
        node = L[node];
        hi = mid;
      } else {
        need -= here;
        node = R[node];
        lo = mid + 1;
      }
    }
    answers.push(lo);
  }
  return answers;
}

const [n, q] = data;
const a = data.slice(2, 2 + n), l = [], k = [];
for (let at = 2 + n, i = 0; i < q; i++) {
  l.push(data[at++]);
  k.push(data[at++]);
}
console.log(regularSlip(n, a, q, l, k).join("\n"));
