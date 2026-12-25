const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ops[k] is [1, i, x] or [2, l, s]. Return the answers of the type 2 messages.
function farthestHouse(n, need, ops) {
  const now = [0, ...need];
  const tree = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    tree[i] += now[i];
    const j = i + (i & -i);
    if (j <= n) tree[j] += tree[i];
  }
  let top = 1;
  while (top * 2 <= n) top *= 2;
  const out = [];
  for (let [t, a, b] of ops) {
    if (t === 1) {
      const change = b - now[a];
      now[a] = b;
      for (; a <= n; a += a & -a) tree[a] += change;
    } else {
      let left = b;
      for (let j = a - 1; j > 0; j -= j & -j) left += tree[j];
      let at = 0;
      for (let step = top; step > 0; step = step >> 1) {
        if (at + step <= n && tree[at + step] <= left) {
          at += step;
          left -= tree[at];
        }
      }
      out.push(at);
    }
  }
  return out;
}

const n = d[0];
const q = d[1];
const ops = [];
for (let k = 0; k < q; k++) ops.push(d.slice(2 + n + 3 * k, 5 + n + 3 * k));
console.log(farthestHouse(n, d.slice(2, 2 + n), ops).join("\n"));
