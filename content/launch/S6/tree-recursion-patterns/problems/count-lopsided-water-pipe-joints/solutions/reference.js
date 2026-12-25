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

// Return the number of joints whose two sides differ in reach by more than 1.
function lopsidedJoints(root) {
  let bad = 0;
  const reachOf = (node) => {
    if (node === null) return 0;
    const left = reachOf(node.left);
    const right = reachOf(node.right);
    if (Math.abs(left - right) > 1) bad++;
    return Math.max(left, right) + 1;
  };
  reachOf(root);
  return bad;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(lopsidedJoints(root));
