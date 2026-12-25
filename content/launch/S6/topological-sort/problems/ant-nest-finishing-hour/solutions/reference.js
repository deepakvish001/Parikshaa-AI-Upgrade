const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// t[i] is the time of room i + 1; rules holds [u, v]. Return the hour or -1.
function nestReadyHour(t, rules) {
  const n = t.length;
  const after = Array.from({ length: n }, () => []);
  const waiting = new Int32Array(n);
  for (const [u, v] of rules) { after[u - 1].push(v - 1); waiting[v - 1]++; }
  const ready = [];
  for (let i = 0; i < n; i++) if (waiting[i] === 0) ready.push(i);
  const start = new Array(n).fill(0);
  let done = 0, best = 0;
  while (ready.length) {
    const room = ready.pop();
    const end = start[room] + t[room];
    done++;
    if (end > best) best = end;
    for (const v of after[room]) {
      if (end > start[v]) start[v] = end;
      if (--waiting[v] === 0) ready.push(v);
    }
  }
  return done === n ? best : -1;
}

const n = data[0], m = data[1];
const t = data.slice(2, 2 + n);
const rules = [];
for (let i = 0; i < m; i++) rules.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(String(nestReadyHour(t, rules)));
