const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const LEFT = new Int32Array(8000000), RIGHT = new Int32Array(8000000), SUM = new Int32Array(8000000);
let used = 1;

function addAt(node, lo, hi, pos, delta) {
  const copy = used++;
  LEFT[copy] = LEFT[node];
  RIGHT[copy] = RIGHT[node];
  SUM[copy] = SUM[node] + delta;
  if (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (pos <= mid) LEFT[copy] = addAt(LEFT[node], lo, mid, pos, delta);
    else RIGHT[copy] = addAt(RIGHT[node], mid + 1, hi, pos, delta);
  }
  return copy;
}

// a[i] is the case number of box i + 1; question j is (x[j], y[j]). Return the answers.
function countRuns(a, x, y) {
  const n = a.length;
  let top = 0;
  const last = new Int32Array(n + 2), version = new Int32Array(n + 1);
  for (let r = 1; r <= n; r++) {
    const v = a[r - 1];
    for (let w = v; w >= v - 1; w--)
      if (w >= 1 && last[w] > last[w + 1]) {
        top = addAt(top, 1, n, last[w], -1);
        if (last[w + 1]) top = addAt(top, 1, n, last[w + 1], 1);
      }
    last[v] = r;
    top = addAt(top, 1, n, r, 1);
    if (last[v + 1]) top = addAt(top, 1, n, last[v + 1], -1);
    version[r] = top;
  }
  const answers = [];
  let previous = 0;
  for (let j = 0; j < x.length; j++) {
    let l = ((x[j] + previous) % n) + 1, r = ((y[j] + previous) % n) + 1;
    if (l > r) [l, r] = [r, l];
    let node = version[r], lo = 1, hi = n, total = 0;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (l <= mid) {
        total += SUM[RIGHT[node]];
        node = LEFT[node];
        hi = mid;
      } else {
        node = RIGHT[node];
        lo = mid + 1;
      }
    }
    previous = total + SUM[node];
    answers.push(previous);
  }
  return answers;
}

const [n, q] = data;
const x = [], y = [];
for (let j = 0; j < q; j++) {
  x.push(data[2 + n + 2 * j]);
  y.push(data[3 + n + 2 * j]);
}
console.log(countRuns(data.slice(2, 2 + n), x, y).join(" "));
