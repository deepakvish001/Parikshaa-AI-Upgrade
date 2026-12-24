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

// Return how many people have equal coin totals on their two sides.
function countBalanced(root) {
  const order = [root];
  for (let i = 0; i < order.length; i++) {
    if (order[i].left !== null) order.push(order[i].left);
    if (order[i].right !== null) order.push(order[i].right);
  }
  let result = 0;
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    const a = node.left === null ? 0 : node.left.val;
    const b = node.right === null ? 0 : node.right.val;
    if (a === b) result++;
    node.val += a + b;
  }
  return result;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(countBalanced(root));
