const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ops holds [1, i, v] or [2, l, r, x]. Return [level, spilled] for each kind 2.
function tankLog(C, d, ops) {
  let size = 1;
  while (size < d.length) size *= 2;
  // a block: [shift, floor, ceiling, spill from 0, spill from C]
  const leaf = (v) => [v, Math.min(C, Math.max(0, v)), Math.min(C, Math.max(0, C + v)), Math.max(0, v - C), Math.max(0, v)];
  const levelAfter = (t, x) => Math.min(t[2], Math.max(t[1], x + t[0]));
  const spillFrom = (t, x) => t[3] + Math.max(0, x - (C - (t[4] - t[3])));
  const join = (a, b) => [
    a[0] + b[0],
    levelAfter(b, a[1]),
    levelAfter(b, a[2]),
    spillFrom(a, 0) + spillFrom(b, levelAfter(a, 0)),
    spillFrom(a, C) + spillFrom(b, levelAfter(a, C)),
  ];
  const tree = new Array(2 * size);
  for (let i = 0; i < size; i++) tree[size + i] = leaf(i < d.length ? d[i] : 0);
  for (let node = size - 1; node > 0; node--) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
  const answers = [];
  for (const op of ops) {
    if (op[0] === 1) {
      let node = size + op[1] - 1;
      tree[node] = leaf(op[2]);
      for (node >>= 1; node > 0; node >>= 1) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
      continue;
    }
    const left = [];
    const right = [];
    for (let a = size + op[1] - 1, b = size + op[2]; a < b; a >>= 1, b >>= 1) {
      if (a & 1) left.push(a++);
      if (b & 1) right.push(--b);
    }
    let x = op[3];
    let total = 0;
    for (const node of left.concat(right.reverse())) {
      total += spillFrom(tree[node], x);
      x = levelAfter(tree[node], x);
    }
    answers.push([x, total]);
  }
  return answers;
}

let at = 0;
const n = data[at++];
const q = data[at++];
const C = data[at++];
const d = data.slice(at, at + n);
at += n;
const ops = [];
for (let k = 0; k < q; k++) {
  const size = data[at] === 1 ? 3 : 4;
  ops.push(data.slice(at, at + size));
  at += size;
}
console.log(tankLog(C, d, ops).map((a) => a.join(" ")).join("\n"));
