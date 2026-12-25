const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events: array of [type, a, b, d]. Return the answers of type 2.
function bestDeals(c, send, receive, events) {
  const low = -Infinity;
  const n = send.length;
  let size = 1;
  while (size < n) size *= 2;
  const up = new Array(2 * size).fill(low);
  const down = up.slice();
  const best = up.slice();
  const pull = (v) => {
    const a = 2 * v;
    const b = a + 1;
    up[v] = Math.max(up[a], up[b]);
    down[v] = Math.max(down[a], down[b]);
    best[v] = Math.max(best[a], best[b], up[a] + down[b]);
  };
  for (let i = 0; i < n; i++) {
    up[size + i] = send[i] + c * i;
    down[size + i] = receive[i] - c * i;
  }
  for (let v = size - 1; v > 0; v--) pull(v);
  const answers = [];
  for (const [kind, x, y, z] of events) {
    if (kind === 1) {
      let v = size + x - 1;
      up[v] = y + c * (x - 1);
      down[v] = z - c * (x - 1);
      for (v >>= 1; v > 0; v >>= 1) pull(v);
      continue;
    }
    const left = [];
    const right = [];
    for (let lo = size + x - 1, hi = size + y; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) left.push(lo++);
      if (hi & 1) right.push(--hi);
    }
    let sender = low;
    let deal = low;
    for (const v of left.concat(right.reverse())) {
      deal = Math.max(deal, best[v], sender + down[v]);
      sender = Math.max(sender, up[v]);
    }
    answers.push(deal);
  }
  return answers;
}

const [n, q, c] = data;
const send = data.slice(3, 3 + n);
const receive = data.slice(3 + n, 3 + 2 * n);
const events = [];
for (let i = 0, p = 3 + 2 * n; i < q; i++, p += 4) events.push(data.slice(p, p + 4));
console.log(bestDeals(c, send, receive, events).join("\n"));
