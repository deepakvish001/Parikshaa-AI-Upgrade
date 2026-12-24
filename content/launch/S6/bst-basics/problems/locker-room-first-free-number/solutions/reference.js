const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return one locker number for every lucky number in asks.
function freeLockers(n, val, left, right, asks) {
  const a = [], stack = [];
  let node = 1;
  while (stack.length > 0 || node) {
    while (node) {
      stack.push(node);
      node = left[node];
    }
    node = stack.pop();
    a.push(val[node]);
    node = right[node];
  }
  const after = new Array(n);
  for (let i = n - 1; i >= 0; i--) {
    const joined = i + 1 < n && a[i + 1] === a[i] + 1;
    after[i] = joined ? after[i + 1] : a[i] + 1;
  }
  return asks.map((x) => {
    let lo = 0, hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo < n && a[lo] === x ? after[lo] : x;
  });
}

const n = data[0];
const val = [0], left = [0], right = [0];
for (let i = 1; i <= n; i++) {
  val.push(data[3 * i - 2]);
  left.push(data[3 * i - 1]);
  right.push(data[3 * i]);
}
const asks = data.slice(3 * n + 2, 3 * n + 2 + data[3 * n + 1]);
console.log(freeLockers(n, val, left, right, asks).join(" "));
