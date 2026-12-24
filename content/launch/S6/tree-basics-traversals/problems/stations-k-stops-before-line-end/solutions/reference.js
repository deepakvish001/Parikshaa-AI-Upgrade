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
// Return the passengers at stations whose farthest end below is exactly k stops away.
function shortTotal(root, k) {
  let total = 0;
  const walk = (node) => {
    if (node === null) return -1;
    const far = Math.max(walk(node.left), walk(node.right)) + 1;
    if (far === k) total += node.val;
    return far;
  };
  walk(root);
  return total;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
const k = data[m + 1];
console.log(shortTotal(root, k));
