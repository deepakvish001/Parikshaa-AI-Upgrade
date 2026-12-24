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

// Return the fewest trail walks to visit every hut marked 1, starting at the root.
function shortestRound(root) {
  const order = [root];
  root.depth = 0;
  for (let i = 0; i < order.length; i++) {
    for (const next of [order[i].left, order[i].right]) {
      if (!next) continue;
      next.depth = order[i].depth + 1;
      order.push(next);
    }
  }
  let trails = 0;
  let deepest = 0;
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    const a = node.left ? node.left.wanted : 0;
    const b = node.right ? node.right.wanted : 0;
    trails += a + b;
    if (node.val === 1) deepest = Math.max(deepest, node.depth);
    node.wanted = a || b || node.val === 1 ? 1 : 0;
  }
  return 2 * trails - deepest;
}

let pos = 0;
const rootM = data[pos++];
const root = build(data.slice(pos, pos + rootM));
pos += rootM;
console.log(String(shortestRound(root)));
