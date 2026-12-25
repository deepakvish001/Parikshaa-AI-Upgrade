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
// Return how many people can cover the gap between their two sides with their own coins.
function countCoverable(root) {
  const order = [root];
  for (let i = 0; i < order.length; i++) {
    if (order[i].left !== null) order.push(order[i].left);
    if (order[i].right !== null) order.push(order[i].right);
  }
  const total = new Map([[null, 0]]);
  let found = 0;
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    const a = total.get(node.left);
    const b = total.get(node.right);
    if (Math.abs(a - b) <= node.val) found++;
    total.set(node, a + b + node.val);
  }
  return found;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(countCoverable(root));
