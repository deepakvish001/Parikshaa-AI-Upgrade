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

// Return the size of the largest subtree that is height balanced everywhere.
function largestLevelPart(root) {
  const order = [root];
  for (let h = 0; h < order.length; h++) {
    if (order[h].left !== null) order.push(order[h].left);
    if (order[h].right !== null) order.push(order[h].right);
  }
  let best = 0;
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    const left = node.left === null ? 0 : node.left.tall;
    const right = node.right === null ? 0 : node.right.tall;
    node.size = 1 + (node.left === null ? 0 : node.left.size) + (node.right === null ? 0 : node.right.size);
    if (left < 0 || right < 0 || Math.abs(left - right) > 1) {
      node.tall = -1;
    } else {
      node.tall = Math.max(left, right) + 1;
      best = Math.max(best, node.size);
    }
  }
  return best;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(largestLevelPart(root));
