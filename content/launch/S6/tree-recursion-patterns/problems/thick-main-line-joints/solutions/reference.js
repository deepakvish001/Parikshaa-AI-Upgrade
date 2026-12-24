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

// Return the number of joints whose grade equals the grade of the root.
function mainLineJoints(root) {
  const order = [root];
  for (let i = 0; i < order.length; i++) {
    if (order[i].left) order.push(order[i].left);
    if (order[i].right) order.push(order[i].right);
  }
  const tally = new Array(16).fill(0);
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    const a = node.left ? node.left.g : 0;
    const b = node.right ? node.right.g : 0;
    node.g = a === b ? a + 1 : Math.max(a, b);
    tally[node.g]++;
  }
  return tally[root.g];
}

let pos = 0;
const rootM = data[pos++];
const root = build(data.slice(pos, pos + rootM));
pos += rootM;
console.log(String(mainLineJoints(root)));
