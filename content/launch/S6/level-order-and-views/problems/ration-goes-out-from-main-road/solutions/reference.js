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

// Return the houses column by column from the main road outwards, west before east.
function rationOrder(root) {
  const columns = new Map();
  const todo = [[root, 0]];
  for (let i = 0; i < todo.length; i++) {
    const [node, x] = todo[i];
    if (!columns.has(x)) columns.set(x, []);
    columns.get(x).push(node.val);
    if (node.left) todo.push([node.left, x - 1]);
    if (node.right) todo.push([node.right, x + 1]);
  }
  const order = [];
  for (const x of [...columns.keys()].sort((a, b) => Math.abs(a) - Math.abs(b) || a - b)) {
    for (const v of columns.get(x)) order.push(v);
  }
  return order;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(rationOrder(root).join(" "));
