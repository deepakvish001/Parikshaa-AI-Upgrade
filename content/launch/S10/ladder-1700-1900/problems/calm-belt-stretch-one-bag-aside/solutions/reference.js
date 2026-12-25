const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A tree over positions; each node keeps the two largest and two smallest weights below it.
function join(a, b) {
  if (b[0] > a[0]) {
    a[1] = a[0] > b[1] ? a[0] : b[1];
    a[0] = b[0];
  } else if (b[0] > a[1]) a[1] = b[0];
  if (b[2] < a[2]) {
    a[3] = a[2] < b[3] ? a[2] : b[3];
    a[2] = b[2];
  } else if (b[2] < a[3]) a[3] = b[2];
}

function countCalm(n, d, w) {
  let base = 1;
  while (base < n) base *= 2;
  const tree = [];
  for (let i = 0; i < 2 * base; i++) tree.push([0, 0, 2e9, 2e9]);
  for (let i = 0; i < n; i++) join(tree[base + i], [w[i], 0, w[i], 2e9]);
  for (let i = base - 1; i > 0; i--) {
    join(tree[i], tree[2 * i]);
    join(tree[i], tree[2 * i + 1]);
  }
  const got = [0, 0, 2e9, 2e9];
  let total = 0;
  let left = 0;
  for (let right = 0; right < n; right++) {
    while (right - left > 1) {
      got[0] = got[1] = 0;
      got[2] = got[3] = 2e9;
      for (let a = base + left, b = base + right + 1; a < b; a >>= 1, b >>= 1) {
        if (a & 1) join(got, tree[a++]);
        if (b & 1) join(got, tree[--b]);
      }
      if (got[1] - got[2] <= d || got[0] - got[3] <= d) break;
      left++;
    }
    total += right - left + 1;
  }
  return total;
}

console.log(String(countCalm(data[0], data[1], data.slice(2))));
