const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// t[i] is the time of room i + 1; rules holds [u, v]. Return n numbers.
function spareHours(t, rules) {
  const n = t.length;
  const after = Array.from({ length: n }, () => []);
  const waiting = new Int32Array(n);
  for (const [u, v] of rules) { after[u - 1].push(v - 1); waiting[v - 1]++; }
  const order = [];
  for (let i = 0; i < n; i++) if (waiting[i] === 0) order.push(i);
  const start = new Array(n).fill(0);
  let total = 0;
  for (let i = 0; i < order.length; i++) {
    const room = order[i];
    const done = start[room] + t[room];
    if (done > total) total = done;
    for (const v of after[room]) {
      if (done > start[v]) start[v] = done;
      if (--waiting[v] === 0) order.push(v);
    }
  }
  const end = new Array(n).fill(total);
  const spare = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const room = order[i];
    for (const v of after[room]) if (end[v] - t[v] < end[room]) end[room] = end[v] - t[v];
    spare[room] = end[room] - t[room] - start[room];
  }
  return spare;
}

const n = data[0], m = data[1];
const t = data.slice(2, 2 + n);
const rules = [];
for (let i = 0; i < m; i++) rules.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(spareHours(t, rules).join(" "));
