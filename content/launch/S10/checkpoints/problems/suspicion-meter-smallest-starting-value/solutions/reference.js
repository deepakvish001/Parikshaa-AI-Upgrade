const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ops[k] is [1, i, v] or [2, l, r, g]. Return the answers of the type 2 operations.
function smallestStarts(n, H, d, ops) {
  let size = 1;
  while (size < n) size *= 2;
  const join = (a, b) => [
    a[0] + b[0],
    Math.min(b[2], Math.max(b[1], a[1] + b[0])),
    Math.min(b[2], Math.max(b[1], a[2] + b[0])),
  ];
  const tree = new Array(2 * size);
  for (let k = size; k < 2 * size; k++) tree[k] = [k - size < n ? d[k - size] : 0, 0, H];
  for (let k = size - 1; k > 0; k--) tree[k] = join(tree[2 * k], tree[2 * k + 1]);
  const answers = [];
  for (const op of ops) {
    if (op[0] === 1) {
      let k = size + op[1] - 1;
      tree[k] = [op[2], 0, H];
      for (k >>= 1; k; k >>= 1) tree[k] = join(tree[2 * k], tree[2 * k + 1]);
      continue;
    }
    const g = op[3];
    let left = [0, 0, H], right = [0, 0, H];
    for (let lo = op[1] - 1 + size, hi = op[2] + size; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) left = join(left, tree[lo++]);
      if (hi & 1) right = join(tree[--hi], right);
    }
    const whole = join(left, right);
    if (g > whole[2]) answers.push(-1);
    else if (g <= whole[1]) answers.push(0);
    else answers.push(Math.max(0, g - whole[0]));
  }
  return answers;
}

const [n, q, H] = data;
const d = data.slice(3, 3 + n);
const ops = [];
for (let t = 0, at = 3 + n; t < q; t++) {
  const size = data[at] === 1 ? 3 : 4;
  ops.push(data.slice(at, at + size));
  at += size;
}
const answers = smallestStarts(n, H, d, ops);
if (answers.length) console.log(answers.join("\n"));
