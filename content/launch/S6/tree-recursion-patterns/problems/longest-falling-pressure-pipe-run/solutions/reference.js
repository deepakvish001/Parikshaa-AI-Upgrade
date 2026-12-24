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

// Return the number of nodes on the longest path whose values strictly fall from one end to the other.
function longestFallingRun(root) {
  const order = [root];
  for (let h = 0; h < order.length; h++) {
    if (order[h].left !== null) order.push(order[h].left);
    if (order[h].right !== null) order.push(order[h].right);
  }
  let best = 0;
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    const down = [0, 0];
    const up = [0, 0];
    [node.left, node.right].forEach((child, side) => {
      if (child === null) return;
      if (child.val < node.val) down[side] = child.fall;
      else if (child.val > node.val) up[side] = child.rise;
    });
    best = Math.max(best, down[0] + 1 + up[1], down[1] + 1 + up[0]);
    node.fall = Math.max(...down) + 1;
    node.rise = Math.max(...up) + 1;
  }
  return best;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(longestFallingRun(root));
