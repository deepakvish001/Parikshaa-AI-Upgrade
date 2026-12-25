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

// Return the largest value(upper) - value(lower) with lower at least k edges below upper, or 0.
function biggestFall(root, k) {
  let best = 0;
  const high = [];
  const stack = [[root, 0]];
  while (stack.length > 0) {
    const [node, depth] = stack.pop();
    high[depth] = depth === 0 ? node.val : Math.max(high[depth - 1], node.val);
    if (depth >= k) best = Math.max(best, high[depth - k] - node.val);
    if (node.right) stack.push([node.right, depth + 1]);
    if (node.left) stack.push([node.left, depth + 1]);
  }
  return best;
}

let pos = 0;
const rootM = data[pos++];
const root = build(data.slice(pos, pos + rootM));
pos += rootM;
const k = data[pos++];
console.log(String(biggestFall(root, k)));
