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

// Return the number of desks on the longest chain from root.
function longestChain(root) {
  const depthOf = (node) => (node === null ? 0 : Math.max(depthOf(node.left), depthOf(node.right)) + 1);
  return depthOf(root);
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(longestChain(root));
