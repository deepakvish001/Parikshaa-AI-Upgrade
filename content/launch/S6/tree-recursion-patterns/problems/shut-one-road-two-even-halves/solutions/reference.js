const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a is the level order, -1 for no child
function build(a) {
  const make = (val) => ({ val, left: null, right: null });
  const root = make(a[0]);
  const q = [root];
  let i = 1;
  for (let h = 0; h < q.length; h++) {
    const node = q[h];
    if (i < a.length && a[i] !== -1) q.push((node.left = make(a[i])));
    i++;
    if (i < a.length && a[i] !== -1) q.push((node.right = make(a[i])));
    i++;
  }
  return root;
}

// Return the smallest difference between the two sides after removing one edge.
function smallestGap(root) {
  const order = [root];
  for (let h = 0; h < order.length; h++) {
    if (order[h].left !== null) order.push(order[h].left);
    if (order[h].right !== null) order.push(order[h].right);
  }
  const sums = [];
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    node.sum = node.val + (node.left === null ? 0 : node.left.sum) + (node.right === null ? 0 : node.right.sum);
    sums.push(node.sum);
  }
  const total = root.sum;
  let best = total;
  for (let i = 0; i + 1 < sums.length; i++) best = Math.min(best, Math.abs(total - 2 * sums[i]));
  return best;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(smallestGap(root));
