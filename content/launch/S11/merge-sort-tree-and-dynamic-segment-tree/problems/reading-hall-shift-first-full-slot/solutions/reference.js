const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[k] is [1, i, v] or [2, l, c]. Return the answer of every event of type 2.
function firstFullSlot(n, change, events) {
  let size = 1;
  while (size < n) size *= 2;
  const total = new Array(2 * size).fill(0);
  const best = new Array(2 * size).fill(0);
  for (let i = 0; i < n; i++) total[size + i] = best[size + i] = change[i];
  const pull = (v) => {
    total[v] = total[2 * v] + total[2 * v + 1];
    best[v] = Math.max(best[2 * v], total[2 * v] + best[2 * v + 1]);
  };
  for (let v = size - 1; v > 0; v--) pull(v);
  const out = [];
  for (const [t, a, b] of events) {
    if (t === 1) {
      let v = size + a - 1;
      total[v] = best[v] = b;
      for (v >>= 1; v > 0; v >>= 1) pull(v);
      continue;
    }
    let node = a - 1 + size, acc = 0, answer = -1;
    while (true) {
      while (node % 2 === 0) node >>= 1;
      if (acc + best[node] >= b) {
        while (node < size) {
          node *= 2;
          if (acc + best[node] < b) {
            acc += total[node];
            node++;
          }
        }
        answer = node - size + 1;
        break;
      }
      acc += total[node];
      node++;
      if ((node & (node - 1)) === 0) break;
    }
    out.push(answer);
  }
  return out;
}

const n = data[0], q = data[1];
const change = data.slice(2, 2 + n);
const events = [];
for (let k = 0; k < q; k++) events.push(data.slice(2 + n + 3 * k, 5 + n + 3 * k));
console.log(firstFullSlot(n, change, events).join("\n"));
