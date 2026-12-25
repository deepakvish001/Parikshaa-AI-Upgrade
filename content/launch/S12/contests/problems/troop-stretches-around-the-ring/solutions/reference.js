const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events holds [kind, a, b]. Return the answer after each event.
function countStretches(n, events) {
  const ids = n + events.length;
  const troop = new Int32Array(n), head = new Int32Array(ids).fill(-1), size = new Int32Array(ids);
  const nxt = new Int32Array(n).fill(-1), prv = new Int32Array(n).fill(-1);
  for (let i = 0; i < n; i++) {
    troop[i] = i;
    head[i] = i;
    size[i] = 1;
  }
  let edges = n > 1 ? n : 0;
  const move = (x, t) => {
    const old = troop[x], left = (x + n - 1) % n, right = (x + 1) % n;
    if (n > 1) edges -= (troop[left] !== old) + (troop[right] !== old);
    if (prv[x] >= 0) nxt[prv[x]] = nxt[x];
    else head[old] = nxt[x];
    if (nxt[x] >= 0) prv[nxt[x]] = prv[x];
    size[old]--;
    troop[x] = t;
    prv[x] = -1;
    nxt[x] = head[t];
    if (head[t] >= 0) prv[head[t]] = x;
    head[t] = x;
    size[t]++;
    if (n > 1) edges += (troop[left] !== t) + (troop[right] !== t);
  };
  let fresh = n;
  const out = [];
  for (const [kind, a, b] of events) {
    let x = troop[a - 1];
    if (kind === 1) {
      let y = troop[b - 1];
      if (x !== y) {
        if (size[x] < size[y]) [x, y] = [y, x];
        while (head[y] >= 0) move(head[y], x);
      }
    } else if (size[x] > 1) {
      move(a - 1, fresh++);
    }
    out.push(Math.max(1, edges));
  }
  return out;
}

const [n, q] = data;
const events = [];
let at = 2;
for (let i = 0; i < q; i++) {
  if (data[at] === 1) {
    events.push([1, data[at + 1], data[at + 2]]);
    at += 3;
  } else {
    events.push([2, data[at + 1], 0]);
    at += 2;
  }
}
console.log(countStretches(n, events).join("\n"));
