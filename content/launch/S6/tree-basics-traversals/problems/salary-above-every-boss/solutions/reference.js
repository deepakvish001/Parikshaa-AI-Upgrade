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

// Return how many employees have no boss above them who earns more.
function countStandouts(root) {
  const stack = [[root, 0]];
  let total = 0;
  while (stack.length > 0) {
    const [node, above] = stack.pop();
    if (node.val >= above) total++;
    const high = Math.max(above, node.val);
    if (node.right !== null) stack.push([node.right, high]);
    if (node.left !== null) stack.push([node.left, high]);
  }
  return total;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(countStandouts(root));
