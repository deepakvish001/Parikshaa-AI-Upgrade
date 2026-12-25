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

// Return the smallest total of minutes to add so that all leaves are reached at the same time.
function waitingMinutes(root) {
  const order = [root];
  for (let i = 0; i < order.length; i++) {
    if (order[i].left) order.push(order[i].left);
    if (order[i].right) order.push(order[i].right);
  }
  let total = 0;
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    const a = node.left ? node.left.down : 0;
    const b = node.right ? node.right.down : 0;
    if (node.left && node.right) total += Math.abs(a - b);
    node.down = node.val + Math.max(a, b);
  }
  return total;
}

let pos = 0;
const rootM = data[pos++];
const root = build(data.slice(pos, pos + rootM));
pos += rootM;
console.log(String(waitingMinutes(root)));
