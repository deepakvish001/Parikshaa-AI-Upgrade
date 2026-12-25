const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events: array of [type, a, b]. Return the answers of type 2.
function darkDays(change, events) {
  const n = change.length;
  let size = 1;
  while (size < n) size *= 2;
  const total = new Array(2 * size).fill(0);
  const low = total.slice();
  for (let i = 0; i < n; i++) total[size + i] = low[size + i] = change[i];
  const pull = (v) => {
    const a = 2 * v;
    const b = a + 1;
    total[v] = total[a] + total[b];
    low[v] = Math.min(low[a], total[a] + low[b]);
  };
  for (let v = size - 1; v > 0; v--) pull(v);
  const answers = [];
  for (const [kind, x, y] of events) {
    if (kind === 1) {
      let v = size + x - 1;
      total[v] = low[v] = y;
      for (v >>= 1; v > 0; v >>= 1) pull(v);
      continue;
    }
    let charge = y;
    let v = size + x - 1;
    let found = -1;
    while (true) {
      if (charge + low[v] < 0) {
        while (v < size) {
          v *= 2;
          if (charge + low[v] >= 0) {
            charge += total[v];
            v++;
          }
        }
        found = v - size + 1;
        break;
      }
      charge += total[v];
      while (v % 2 === 1) v >>= 1;
      if (v === 0) break;
      v++;
    }
    answers.push(found);
  }
  return answers;
}

const [n, q] = data;
const change = data.slice(2, 2 + n);
const events = [];
for (let i = 0; i < q; i++) events.push(data.slice(2 + n + 3 * i, 5 + n + 3 * i));
console.log(darkDays(change, events).join("\n"));
