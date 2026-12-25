const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ops[k] is [1, l, r, x] or [2, l, r]. Return the answers of the type 2 messages.
function streetBills(n, rate, ops) {
  const cost = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) cost[i + 1] = cost[i] + rate[i];
  const times = new Array(n + 1).fill(0);
  const less = new Array(n + 1).fill(0);
  const add = (tree, at, value) => {
    for (; at <= n; at += at & -at) tree[at] += value;
  };
  const bill = (i) => {
    let a = 0;
    let b = 0;
    for (let at = i; at > 0; at -= at & -at) {
      a += times[at];
      b += less[at];
    }
    return a * cost[i] - b;
  };
  const out = [];
  for (const [t, l, r, x] of ops) {
    if (t === 1) {
      add(times, l, x);
      add(times, r + 1, -x);
      add(less, l, x * cost[l - 1]);
      add(less, r + 1, -x * cost[r]);
    } else out.push(bill(r) - bill(l - 1));
  }
  return out;
}

const n = data[0];
const ops = [];
for (let k = 0, at = 2 + n; k < data[1]; k++) {
  const size = data[at] === 1 ? 4 : 3;
  ops.push(data.slice(at, at + size));
  at += size;
}
console.log(streetBills(n, data.slice(2, 2 + n), ops).join("\n"));
