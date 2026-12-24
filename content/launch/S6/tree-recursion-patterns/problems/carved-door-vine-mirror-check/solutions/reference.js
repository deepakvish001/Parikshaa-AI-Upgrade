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

// Return 1 if the tree is its own mirror image, else 0.
function isMirrorDoor(root) {
  const mirrorPair = (a, b) => {
    if (a === null || b === null) return a === b;
    return a.val === b.val && mirrorPair(a.left, b.right) && mirrorPair(a.right, b.left);
  };
  return mirrorPair(root.left, root.right) ? 1 : 0;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(isMirrorDoor(root));
