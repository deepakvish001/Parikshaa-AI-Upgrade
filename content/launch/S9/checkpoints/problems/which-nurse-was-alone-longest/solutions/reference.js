const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Shift i is [s[i], e[i]). Return [nurse number from 1, alone minutes].
function loneliest(n, s, e) {
  const events = [];
  for (let i = 0; i < n; i++) {
    events.push([s[i], i + 1, 1]);
    events.push([e[i], i + 1, -1]);
  }
  events.sort((a, b) => a[0] - b[0]);
  const alone = new Array(n + 1).fill(0);
  let on = 0;
  let who = 0;
  let before = 0;
  for (const [time, nurse, step] of events) {
    if (on === 1) alone[who] += time - before;
    on += step;
    who ^= nurse;
    before = time;
  }
  let best = 1;
  for (let i = 2; i <= n; i++) if (alone[i] > alone[best]) best = i;
  return [best, alone[best]];
}

const n = data[0];
const s = [];
const e = [];
for (let i = 0; i < n; i++) {
  s.push(data[1 + 2 * i]);
  e.push(data[2 + 2 * i]);
}
console.log(loneliest(n, s, e).join(" "));
