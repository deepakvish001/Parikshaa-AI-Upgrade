const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ops[k] is [1, l, r, a, d] or [2, i]. Return the answers of the type 2 messages.
function poleCharges(n, ops) {
  const slope = new Array(n + 1).fill(0);
  const base = new Array(n + 1).fill(0);
  const add = (tree, at, value) => {
    for (; at <= n; at += at & -at) tree[at] += value;
  };
  const out = [];
  for (const op of ops) {
    if (op[0] === 1) {
      const [, l, r, a, d] = op;
      add(slope, l, d);
      add(slope, r + 1, -d);
      add(base, l, a - d * l);
      add(base, r + 1, d * l - a);
    } else {
      let s = 0;
      let b = 0;
      for (let at = op[1]; at > 0; at -= at & -at) {
        s += slope[at];
        b += base[at];
      }
      out.push(s * op[1] + b);
    }
  }
  return out;
}

const n = data[0];
const ops = [];
for (let k = 0, at = 2; k < data[1]; k++) {
  const size = data[at] === 1 ? 5 : 2;
  ops.push(data.slice(at, at + size));
  at += size;
}
console.log(poleCharges(n, ops).join("\n"));
