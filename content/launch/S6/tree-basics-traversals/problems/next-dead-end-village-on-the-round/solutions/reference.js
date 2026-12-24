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
// Return, for every village asked about, the first dead-end village served after it, or -1.
function nextDeadEnds(root, queries) {
  const after = new Int32Array(100000).fill(-1);
  const stack = [];
  let waiting = [];
  let node = root;
  while (node !== null || stack.length > 0) {
    while (node !== null) {
      stack.push(node);
      node = node.left;
    }
    node = stack.pop();
    if (node.left === null && node.right === null) {
      for (const u of waiting) after[u] = node.val;
      waiting = [];
    }
    waiting.push(node.val);
    node = node.right;
  }
  return queries.map((x) => after[x]);
}

const m = data[0];
const root = build(data.slice(1, m + 1));
const queries = data.slice(m + 2);
console.log(nextDeadEnds(root, queries).join(" "));
