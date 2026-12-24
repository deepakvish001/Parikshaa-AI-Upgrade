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

// Return the tags in the order the watchman marks them.
function watchRound(root) {
  const order = [];
  const stack = [root];
  while (stack.length) {
    const node = stack.pop();
    order.push(node.val);
    const kids = [node.left, node.right].filter(Boolean);
    if (kids.length === 2 && kids[0].val < kids[1].val) kids.reverse();
    stack.push(...kids);
  }
  return order;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(watchRound(root).join(" "));
