const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the ready minute of every student, or -1 for one who walks away.
function foodMinutes(t, d, p) {
  const line = [];
  let head = 0;
  const ready = [];
  for (let i = 0; i < t.length; i++) {
    while (head < line.length && line[head] <= t[i]) head++;
    if (line.length - head > p[i]) {
      ready.push(-1);
    } else {
      const start = head < line.length ? line[line.length - 1] : t[i];
      line.push(start + d[i]);
      ready.push(start + d[i]);
    }
  }
  return ready;
}

const n = data[0];
const t = [];
const d = [];
const p = [];
for (let i = 0; i < n; i++) {
  t.push(data[1 + 3 * i]);
  d.push(data[2 + 3 * i]);
  p.push(data[3 + 3 * i]);
}
console.log(foodMinutes(t, d, p).join("\n"));
