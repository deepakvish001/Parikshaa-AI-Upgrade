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

// Return 1 if the two trees are exact copies, else 0.
function sameChart(first, second) {
  const same = (a, b) => {
    if (a === null || b === null) return a === b;
    return a.val === b.val && same(a.left, b.left) && same(a.right, b.right);
  };
  return same(first, second) ? 1 : 0;
}

const m = data[0];
const first = build(data.slice(1, m + 1));
const k = data[m + 1];
const second = build(data.slice(m + 2, m + 2 + k));
console.log(sameChart(first, second));
