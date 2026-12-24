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

// Return the size of the largest subtree shape (sides may swap) that occurs at two different nodes, or 0.
function largestTwinBranch(root) {
  const order = [root];
  for (let i = 0; i < order.length; i++) {
    if (order[i].left) order.push(order[i].left);
    if (order[i].right) order.push(order[i].right);
  }
  const shapes = new Map();
  let best = 0;
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    const a = node.left ? node.left.id : 0;
    const b = node.right ? node.right.id : 0;
    node.size = 1 + (node.left ? node.left.size : 0) + (node.right ? node.right.size : 0);
    const key = Math.min(a, b) + "," + Math.max(a, b);
    if (shapes.has(key)) best = Math.max(best, node.size);
    else shapes.set(key, shapes.size + 1);
    node.id = shapes.get(key);
  }
  return best;
}

let pos = 0;
const rootM = data[pos++];
const root = build(data.slice(pos, pos + rootM));
pos += rootM;
console.log(String(largestTwinBranch(root)));
