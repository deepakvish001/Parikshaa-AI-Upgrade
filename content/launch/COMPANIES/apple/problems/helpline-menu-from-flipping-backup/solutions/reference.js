const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// saved, side: screen numbers. Return the level-by-level list.
function restoreMenu(saved, side) {
  const n = saved.length;
  const where = new Int32Array(n + 1);
  const leftOf = new Int32Array(n + 1);
  const rightOf = new Int32Array(n + 1);
  for (let k = 0; k < n; k++) where[side[k]] = k;
  const parts = [[0, n, 0, 0, true]];
  let at = 0;
  while (parts.length > 0) {
    const [lo, hi, depth, parent, isLeft] = parts.pop();
    const x = saved[at++];
    const k = where[x];
    if (parent) (isLeft ? leftOf : rightOf)[parent] = x;
    let a = [lo, k, depth + 1, x, true];
    let b = [k + 1, hi, depth + 1, x, false];
    if (depth % 2) [a, b] = [b, a];
    if (b[0] < b[1]) parts.push(b);
    if (a[0] < a[1]) parts.push(a);
  }
  const order = [saved[0]];
  for (let i = 0; i < order.length; i++) {
    const x = order[i];
    if (leftOf[x]) order.push(leftOf[x]);
    if (rightOf[x]) order.push(rightOf[x]);
  }
  return order;
}

const n = data[0];
console.log(restoreMenu(data.slice(1, n + 1), data.slice(n + 1)).join(" "));
