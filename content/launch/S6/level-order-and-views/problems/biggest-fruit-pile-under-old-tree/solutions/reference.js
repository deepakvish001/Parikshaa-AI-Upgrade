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

// Return the position of the biggest pile and its mangoes.
function bestPile(root) {
  const piles = new Map();
  const todo = [[root, 0]];
  for (let i = 0; i < todo.length; i++) {
    const [node, x] = todo[i];
    piles.set(x, (piles.get(x) || 0) + node.val);
    if (node.left) todo.push([node.left, x - 1]);
    if (node.right) todo.push([node.right, x + 1]);
  }
  let best = 0;
  let total = -1;
  for (const [x, sum] of piles) {
    if (sum > total || (sum === total && (Math.abs(x) < Math.abs(best) || (Math.abs(x) === Math.abs(best) && x < best)))) {
      best = x;
      total = sum;
    }
  }
  return [best, total];
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(bestPile(root).join(" "));
