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
// Return how many employees earn at least the average salary of the bosses above them.
function countFair(root) {
  const stack = [[root, 0, 0]];
  let fair = 0;
  while (stack.length > 0) {
    const [node, total, people] = stack.pop();
    if (node.val * people >= total) fair++;
    if (node.right !== null) stack.push([node.right, total + node.val, people + 1]);
    if (node.left !== null) stack.push([node.left, total + node.val, people + 1]);
  }
  return fair;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(countFair(root));
