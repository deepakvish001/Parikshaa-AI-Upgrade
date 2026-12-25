const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the remaining numbers in top-first order.
function removeStaff(n, val, left, right, leavers) {
  let root = 1;
  for (const x of leavers) {
    let above = 0, node = root;
    while (node && val[node] !== x) {
      above = node;
      node = x < val[node] ? left[node] : right[node];
    }
    if (!node) continue;
    if (left[node] && right[node]) {
      let lowUp = node, low = left[node];
      while (right[low]) {
        lowUp = low;
        low = right[low];
      }
      let highUp = node, high = right[node];
      while (left[high]) {
        highUp = high;
        high = left[high];
      }
      const takeLow = x - val[low] <= val[high] - x;
      const pick = takeLow ? low : high;
      val[node] = val[pick];
      above = takeLow ? lowUp : highUp;
      node = pick;
    }
    const child = left[node] ? left[node] : right[node];
    if (!above) root = child;
    else if (left[above] === node) left[above] = child;
    else right[above] = child;
  }
  const order = [], todo = root ? [root] : [];
  while (todo.length > 0) {
    const u = todo.pop();
    order.push(val[u]);
    if (right[u]) todo.push(right[u]);
    if (left[u]) todo.push(left[u]);
  }
  return order;
}

const n = data[0];
const val = [0], left = [0], right = [0];
for (let i = 1; i <= n; i++) {
  val.push(data[3 * i - 2]);
  left.push(data[3 * i - 1]);
  right.push(data[3 * i]);
}
const leavers = data.slice(3 * n + 2, 3 * n + 2 + data[3 * n + 1]);
const order = removeStaff(n, val, left, right, leavers);
console.log(order.length ? order.join(" ") : "-1");
