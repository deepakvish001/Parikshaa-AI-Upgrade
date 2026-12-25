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

// Return the largest total of chosen values when every two chosen nodes are at least 3 edges apart.
function mostWater(root) {
  const NONE = -1000000000;
  const order = [root];
  for (let i = 0; i < order.length; i++) {
    if (order[i].left) order.push(order[i].left);
    if (order[i].right) order.push(order[i].right);
  }
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    const a = node.left ? node.left.plan : [NONE, NONE, 0];
    const b = node.right ? node.right.plan : [NONE, NONE, 0];
    const aOff = Math.max(a[1], a[2]);
    const bOff = Math.max(b[1], b[2]);
    node.plan = [node.val + a[2] + b[2], Math.max(a[0] + bOff, b[0] + aOff), aOff + bOff];
  }
  return Math.max(...root.plan);
}

let pos = 0;
const rootM = data[pos++];
const root = build(data.slice(pos, pos + rootM));
pos += rootM;
console.log(String(mostWater(root)));
