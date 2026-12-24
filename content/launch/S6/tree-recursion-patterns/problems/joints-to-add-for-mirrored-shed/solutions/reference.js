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

// Return how many nodes must be added so that the shape is symmetric.
function jointsToAdd(root) {
  let total = 0;
  const all = [root];
  while (all.length > 0) {
    const node = all.pop();
    total++;
    if (node.left !== null) all.push(node.left);
    if (node.right !== null) all.push(node.right);
  }
  let twins = 0;
  const pairs = [[root.left, root.right]];
  while (pairs.length > 0) {
    const [a, b] = pairs.pop();
    if (a === null || b === null) continue;
    twins++;
    pairs.push([a.left, b.right], [a.right, b.left]);
  }
  return total - 1 - 2 * twins;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(jointsToAdd(root));
