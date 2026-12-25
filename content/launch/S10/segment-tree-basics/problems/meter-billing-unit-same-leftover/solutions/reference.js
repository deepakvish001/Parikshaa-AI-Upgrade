const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}
// events: array of [type, a, b]. Return the answers of type 2.
function billingUnits(reading, events) {
  const n = reading.length;
  const a = reading.slice();
  const size = Math.max(1, n - 1);
  const tree = new Array(2 * size).fill(0);
  for (let k = 0; k + 1 < n; k++) tree[size + k] = Math.abs(a[k + 1] - a[k]);
  for (let v = size - 1; v > 0; v--) tree[v] = common(tree[2 * v], tree[2 * v + 1]);
  const answers = [];
  for (const [kind, x, y] of events) {
    if (kind === 1) {
      a[x - 1] = y;
      for (let k = x - 2; k <= x - 1; k++) {
        if (k < 0 || k >= n - 1) continue;
        let v = size + k;
        tree[v] = Math.abs(a[k + 1] - a[k]);
        for (v >>= 1; v > 0; v >>= 1) tree[v] = common(tree[2 * v], tree[2 * v + 1]);
      }
      continue;
    }
    let g = 0;
    for (let lo = size + x - 1, hi = size + y - 1; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) g = common(g, tree[lo++]);
      if (hi & 1) g = common(g, tree[--hi]);
    }
    answers.push(g);
  }
  return answers;
}

const [n, q] = data;
const reading = data.slice(2, 2 + n);
const events = [];
for (let i = 0; i < q; i++) events.push(data.slice(2 + n + 3 * i, 5 + n + 3 * i));
console.log(billingUnits(reading, events).join("\n"));
