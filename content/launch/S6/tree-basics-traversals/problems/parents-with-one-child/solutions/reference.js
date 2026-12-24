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

// Return how many people have exactly one child.
function singleParents(root) {
  const walk = (node) => {
    if (node === null) return 0;
    const one = (node.left !== null) !== (node.right !== null) ? 1 : 0;
    return one + walk(node.left) + walk(node.right);
  };
  return walk(root);
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(singleParents(root));
