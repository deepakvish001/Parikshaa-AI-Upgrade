const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ops[k] is [1, i, x] or [2, l, r]. Return the answers of the type 2 messages.
function risingJoints(n, volt, ops) {
  const v = [0, ...volt];
  const tree = new Int32Array(n + 1);
  const flag = new Int32Array(n + 1);
  const refresh = (j) => {
    if (j < 1 || j >= n) return;
    const now = v[j + 1] > v[j] ? 1 : 0;
    const change = now - flag[j];
    flag[j] = now;
    for (; change !== 0 && j <= n; j += j & -j) tree[j] += change;
  };
  const upto = (j) => {
    let s = 0;
    for (; j > 0; j -= j & -j) s += tree[j];
    return s;
  };
  for (let j = 1; j < n; j++) refresh(j);
  const out = [];
  for (const [t, a, b] of ops) {
    if (t === 1) {
      v[a] = b;
      refresh(a - 1);
      refresh(a);
    } else out.push(upto(b - 1) - upto(a - 1));
  }
  return out;
}

const n = d[0];
const q = d[1];
const ops = [];
for (let k = 0; k < q; k++) ops.push(d.slice(2 + n + 3 * k, 5 + n + 3 * k));
console.log(risingJoints(n, d.slice(2, 2 + n), ops).join("\n"));
