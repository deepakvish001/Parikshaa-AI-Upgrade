const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Node 0 means "no node". Return the root of the merged tree.
function mergeTrees(val, left, right, a, b) {
  if (a === 0) return b;
  if (b === 0) return a;
  const stack = [[a, b]];
  while (stack.length > 0) {
    const [x, y] = stack.pop();
    val[x] += val[y];
    if (left[x] === 0) left[x] = left[y];
    else if (left[y]) stack.push([left[x], left[y]]);
    if (right[x] === 0) right[x] = right[y];
    else if (right[y]) stack.push([right[x], right[y]]);
  }
  return a;
}

const val = [0], left = [0], right = [0], roots = [];
let at = 0;
for (let t = 0; t < 2; t++) {
  const k = data[at++];
  const base = val.length - 1;
  roots.push(k ? base + 1 : 0);
  for (let i = 0; i < k; i++) {
    val.push(data[at]);
    left.push(data[at + 1] ? base + data[at + 1] : 0);
    right.push(data[at + 2] ? base + data[at + 2] : 0);
    at += 3;
  }
}
const root = mergeTrees(val, left, right, roots[0], roots[1]);
const order = root ? [root] : [];
const lines = [];
for (let i = 0; i < order.length; i++) {
  const node = order[i];
  let l = 0, r = 0;
  if (left[node]) l = order.push(left[node]);
  if (right[node]) r = order.push(right[node]);
  lines.push(val[node] + " " + l + " " + r);
}
console.log([order.length, ...lines].join("\n"));
