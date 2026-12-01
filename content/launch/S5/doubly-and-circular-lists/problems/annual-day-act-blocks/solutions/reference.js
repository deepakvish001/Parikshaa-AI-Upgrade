const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Acts 1..n are the nodes of a doubly linked list with two sentinels:
// node 0 is HEAD (before the first act) and node n + 1 is TAIL (after the last act).
// Because HEAD is node 0, "c = 0" (move to the front) needs no special case.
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

function moveBlock(a, b, c) {
  // Cut the block a..b out, then splice it in right after c.
  const before = prv[a];
  const after = nxt[b];
  nxt[before] = after;
  prv[after] = before;
  const rest = nxt[c];
  nxt[c] = a;
  prv[a] = c;
  nxt[b] = rest;
  prv[rest] = b;
}

let pos = 2;
for (let i = 0; i < m; i++) {
  moveBlock(data[pos], data[pos + 1], data[pos + 2]);
  pos += 3;
}
const order = [];
for (let k = nxt[0]; k !== tail; k = nxt[k]) order.push(k);
process.stdout.write(order.join(" ") + "\n");
