const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

function leaveOrder(n, chits) {
  // Friends 1..n sit in a circle: a circular doubly linked list in two arrays.
  const nxt = new Int32Array(n + 1);
  const prv = new Int32Array(n + 1);
  for (let p = 1; p <= n; p++) {
    nxt[p] = (p % n) + 1;
    prv[p] = ((p - 2 + n) % n) + 1;
  }
  let cur = 1;
  let r = n;
  const order = [];
  for (const k of chits) {
    // m places ahead is also r - m places back: walk the shorter way.
    const m = (k - 1) % r;
    if (m <= r - m) {
      for (let s = 0; s < m; s++) cur = nxt[cur];
    } else {
      for (let s = 0; s < r - m; s++) cur = prv[cur];
    }
    const victim = cur;
    order.push(victim);
    const before = prv[victim];
    const after = nxt[victim];
    nxt[before] = after;
    prv[after] = before;
    cur = after;
    r--;
  }
  return order;
}

const n = data[0];
process.stdout.write(leaveOrder(n, data.slice(1, 1 + n)).join(" ") + "\n");
