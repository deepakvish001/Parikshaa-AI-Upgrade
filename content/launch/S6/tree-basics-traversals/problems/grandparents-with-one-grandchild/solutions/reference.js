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
// Return how many people have exactly one grandchild.
function oneGrandchild(root) {
  let found = 0;
  const walk = (node) => {
    if (node === null) return 0;
    const a = walk(node.left);
    const b = walk(node.right);
    if (a + b === 1) found++;
    return (node.left !== null ? 1 : 0) + (node.right !== null ? 1 : 0);
  };
  walk(root);
  return found;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(oneGrandchild(root));
