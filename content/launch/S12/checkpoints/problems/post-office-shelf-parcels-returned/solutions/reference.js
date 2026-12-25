const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leafBlock(v, c) {
  const base = Math.max(0, v - c);
  return [v, Math.min(c, Math.max(0, v)), Math.max(0, Math.min(c, c + v)), base, c - (Math.max(0, v) - base)];
}
function joinBlocks(p, s, c) {
  const low = Math.min(s[2], Math.max(s[1], p[1] + s[0]));
  const high = Math.min(s[2], Math.max(s[1], p[2] + s[0]));
  const at0 = p[3] + s[3] + Math.max(0, p[1] - s[4]);
  const atc = p[3] + c - p[4] + s[3] + Math.max(0, p[2] - s[4]);
  return [p[0] + s[0], low, high, at0, c - (atc - at0)];
}
// Every request is [1, i, v] or [2, l, r, x]. Return [parcels, returned] for every request of type 2.
function shelfReport(n, c, a, requests) {
  let size = 1;
  while (size < n) size *= 2;
  const tree = new Array(2 * size).fill([0, 0, c, 0, c]);
  for (let i = 0; i < n; i++) tree[size + i] = leafBlock(a[i], c);
  for (let i = size - 1; i > 0; i--) tree[i] = joinBlocks(tree[2 * i], tree[2 * i + 1], c);
  const answers = [];
  for (const request of requests) {
    if (request[0] === 1) {
      let i = size + request[1] - 1;
      tree[i] = leafBlock(request[2], c);
      for (i >>= 1; i > 0; i >>= 1) tree[i] = joinBlocks(tree[2 * i], tree[2 * i + 1], c);
      continue;
    }
    let lo = size + request[1] - 1, hi = size + request[2], x = request[3], back = 0;
    const front = [], rear = [];
    for (; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) front.push(lo++);
      if (hi & 1) rear.push(--hi);
    }
    while (rear.length) front.push(rear.pop());
    for (const node of front) {
      const b = tree[node];
      back += b[3] + Math.max(0, x - b[4]);
      x = Math.min(b[2], Math.max(b[1], x + b[0]));
    }
    answers.push([x, back]);
  }
  return answers;
}

const [n, c, q] = data;
const a = data.slice(3, 3 + n);
let at = 3 + n;
const requests = [];
for (let k = 0; k < q; k++) {
  const step = data[at] === 1 ? 3 : 4;
  requests.push(data.slice(at, at + step));
  at += step;
}
console.log(shelfReport(n, c, a, requests).map((p) => p.join(" ")).join("\n"));
