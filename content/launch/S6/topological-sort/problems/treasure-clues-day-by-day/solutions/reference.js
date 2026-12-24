const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rules holds [u, v]: clue v needs clue u. Return the number of clues of each day.
function cluesPerDay(n, rules) {
  const after = Array.from({ length: n + 1 }, () => []);
  const waiting = new Int32Array(n + 1);
  for (const [u, v] of rules) { after[u].push(v); waiting[v]++; }
  let batch = [];
  for (let c = 1; c <= n; c++) if (waiting[c] === 0) batch.push(c);
  const days = [];
  while (batch.length) {
    days.push(batch.length);
    const later = [];
    for (const c of batch) for (const v of after[c]) if (--waiting[v] === 0) later.push(v);
    batch = later;
  }
  return days;
}

const n = data[0], m = data[1];
const rules = [];
for (let i = 0; i < m; i++) rules.push([data[2 + 2 * i], data[3 + 2 * i]]);
const days = cluesPerDay(n, rules);
console.log(days.length);
console.log(days.join(" "));
