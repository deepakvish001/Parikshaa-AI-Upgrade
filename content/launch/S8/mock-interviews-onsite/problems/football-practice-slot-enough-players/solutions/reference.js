const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// busy is a list of [p, a, e]. Return the earliest start or -1.
function earliestSlot(n, k, d, T, busy) {
  const events = [];
  for (const [, a, e] of busy) events.push([a, 1], [e, -1]);
  events.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  events.push([T, 0]);
  let away = 0, last = 0, start = 0;
  for (const [time, change] of events) {
    if (time > last) {
      if (n - away < k) start = time;
      else if (time - start >= d) return start;
      last = time;
    }
    away += change;
  }
  return -1;
}

const [n, k, d, T, b] = data;
const busy = [];
for (let i = 0; i < b; i++) busy.push(data.slice(5 + 3 * i, 8 + 3 * i));
console.log(earliestSlot(n, k, d, T, busy));
