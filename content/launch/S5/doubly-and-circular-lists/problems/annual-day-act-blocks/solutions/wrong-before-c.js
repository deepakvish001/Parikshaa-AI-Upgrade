const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Wrong: puts the block right BEFORE act c instead of right after it ("c = 0" still means
// the front). Every move with c > 0 lands one act too early.
const n = data[0];
const m = data[1];
const tail = n + 1;
const prv = new Int32Array(n + 2);
const nxt = new Int32Array(n + 2);
for (let k = 0; k <= tail; k++) {
  prv[k] = k - 1;
  nxt[k] = k + 1;
}
nxt[tail] = -1;
let pos = 2;
for (let i = 0; i < m; i++) {
  const a = data[pos];
  const b = data[pos + 1];
  let c = data[pos + 2];
  pos += 3;
  const before = prv[a];
  const after = nxt[b];
  nxt[before] = after;
  prv[after] = before;
  if (c !== 0) c = prv[c];
  const rest = nxt[c];
  nxt[c] = a;
  prv[a] = c;
  nxt[b] = rest;
  prv[rest] = b;
}
const order = [];
for (let k = nxt[0]; k !== tail; k = nxt[k]) order.push(k);
process.stdout.write(order.join(" ") + "\n");
