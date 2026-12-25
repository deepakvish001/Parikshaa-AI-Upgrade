const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// gates[i] = [a, b, c] of checkpoint i + 1. An event is [1, i, a, b, c] or [2, l, r, x].
// Return a list of [last pass, stops].
function passTrips(n, k, gates, events) {
  const SIZE = 128, UNIT = 1024;
  const table = Array.from({ length: Math.floor(n / SIZE) + 1 }, () => null);
  const build = (block) => {
    const t = new Int32Array(k + 1);
    for (let x = 0; x <= k; x++) t[x] = x;
    for (let i = (block + 1) * SIZE - 1; i >= block * SIZE; i--) {
      const [a, b, c] = gates[i];
      t.fill(t[c] + UNIT, a, b + 1);
    }
    table[block] = t;
    return t;
  };
  const answers = [];
  for (const e of events) {
    if (e[0] === 1) {
      gates[e[1] - 1] = [e[2], e[3], e[4]];
      table[Math.floor((e[1] - 1) / SIZE)] = null;
      continue;
    }
    let i = e[1] - 1, x = e[3], stops = 0;
    const r = e[2];
    while (i < r) {
      if (i % SIZE === 0 && i + SIZE <= r) {
        const block = i / SIZE;
        const value = (table[block] || build(block))[x];
        x = value % UNIT;
        stops += Math.floor(value / UNIT);
        i += SIZE;
        continue;
      }
      const g = gates[i];
      if (g[0] <= x && x <= g[1]) {
        stops++;
        x = g[2];
      }
      i++;
    }
    answers.push([x, stops]);
  }
  return answers;
}

const [n, k, q] = data;
let at = 3;
const gates = [];
for (let i = 0; i < n; i++, at += 3) gates.push([data[at], data[at + 1], data[at + 2]]);
const events = [];
for (let j = 0; j < q; j++) {
  const len = data[at] === 1 ? 5 : 4;
  events.push(data.slice(at, at + len));
  at += len;
}
console.log(passTrips(n, k, gates, events).map((a) => a.join(" ")).join("\n"));
