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

// Return the largest connected group of nodes with value at most w, when one other node may be repaired.
function largestSafeGroup(root, w) {
  const order = [root];
  for (let i = 0; i < order.length; i++) {
    if (order[i].left) order.push(order[i].left);
    if (order[i].right) order.push(order[i].right);
  }
  let best = 0;
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    const [a0, a1] = node.left ? node.left.sizes : [0, 0];
    const [b0, b1] = node.right ? node.right.sizes : [0, 0];
    let zero = 0;
    let one = 1 + a0 + b0;
    if (node.val <= w) {
      zero = 1 + a0 + b0;
      one = 1 + Math.max(a1 + b0, a0 + b1);
    }
    node.sizes = [zero, one];
    best = Math.max(best, one);
  }
  return best;
}

let pos = 0;
const rootM = data[pos++];
const root = build(data.slice(pos, pos + rootM));
pos += rootM;
const w = data[pos++];
console.log(String(largestSafeGroup(root, w)));
