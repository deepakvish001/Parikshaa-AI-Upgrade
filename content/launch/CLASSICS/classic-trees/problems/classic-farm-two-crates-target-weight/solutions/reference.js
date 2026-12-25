const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Nodes 1..n, root 1, 0 means no child. Return [light, heavy] or [0, 0].
function twoCrates(n, val, left, right, k) {
  const lo = [], hi = [];
  for (let x = 1; x; x = left[x]) lo.push(x);
  for (let x = 1; x; x = right[x]) hi.push(x);
  while (val[lo[lo.length - 1]] < val[hi[hi.length - 1]]) {
    const a = val[lo[lo.length - 1]], b = val[hi[hi.length - 1]];
    if (a + b === k) return [a, b];
    if (a + b < k) {
      for (let x = right[lo.pop()]; x; x = left[x]) lo.push(x);
    } else {
      for (let x = left[hi.pop()]; x; x = right[x]) hi.push(x);
    }
  }
  return [0, 0];
}

const n = data[0], k = data[1];
const val = [0], left = [0], right = [0];
for (let i = 0; i < n; i++) {
  val.push(data[2 + 3 * i]);
  left.push(data[3 + 3 * i]);
  right.push(data[4 + 3 * i]);
}
console.log(twoCrates(n, val, left, right, k).join(" "));
