const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const none = [0, 0, 0, 0, 0, 0, 0, 0, -Infinity];

function leafPart(x) {
  const k = Math.max(x, 0);
  return [x, Math.min(x, 0), k, k, k, k, k, k, x];
}

// total, smallest, start, end, inside, start1, end1, inside1, largest
function join(a, b) {
  return [
    a[0] + b[0],
    Math.min(a[1], b[1]),
    Math.max(a[2], a[0] + b[2]),
    Math.max(b[3], b[0] + a[3]),
    Math.max(a[4], b[4], a[3] + b[2]),
    Math.max(a[5], a[0] + b[5], a[0] - a[1] + b[2]),
    Math.max(b[6], b[0] + a[6], b[0] - b[1] + a[3]),
    Math.max(a[7], b[7], a[6] + b[2], a[3] + b[5]),
    Math.max(a[8], b[8]),
  ];
}
// events: array of [type, a, b]. Return the answers of type 2.
function bestStretch(v, events) {
  const n = v.length;
  let size = 1;
  while (size < n) size *= 2;
  const tree = new Array(2 * size).fill(none);
  for (let i = 0; i < n; i++) tree[size + i] = leafPart(v[i]);
  for (let k = size - 1; k > 0; k--) tree[k] = join(tree[2 * k], tree[2 * k + 1]);
  const answers = [];
  for (const [kind, x, y] of events) {
    if (kind === 1) {
      let k = size + x - 1;
      tree[k] = leafPart(y);
      for (k >>= 1; k > 0; k >>= 1) tree[k] = join(tree[2 * k], tree[2 * k + 1]);
      continue;
    }
    const left = [];
    const right = [];
    for (let lo = size + x - 1, hi = size + y; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) left.push(lo++);
      if (hi & 1) right.push(--hi);
    }
    let acc = none;
    for (const k of left.concat(right.reverse())) acc = join(acc, tree[k]);
    answers.push(acc[8] > 0 ? acc[7] : acc[8]);
  }
  return answers;
}

const [n, q] = data;
const v = data.slice(2, 2 + n);
const events = [];
for (let i = 0; i < q; i++) events.push(data.slice(2 + n + 3 * i, 5 + n + 3 * i));
console.log(bestStretch(v, events).join("\n"));
