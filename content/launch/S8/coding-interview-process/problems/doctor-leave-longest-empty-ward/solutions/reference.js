const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// shifts[i] = [start, end] of doctor i + 1. Return [length, doctor].
function worstLeave(day, shifts) {
  const events = [];
  shifts.forEach(([s, e], i) => events.push([s, 1, i + 1], [e, -1, i + 1]));
  events.sort((a, b) => a[0] - b[0]);
  const best = new Array(shifts.length + 1).fill(0);
  let count = 0, mix = 0, owner = 0, run = 0, zeros = 0, free = 0;
  let at = 0, k = 0;
  while (at < day) {
    while (k < events.length && events[k][0] === at) {
      count += events[k][1];
      mix ^= events[k][2];
      k++;
    }
    const nxt = k < events.length ? events[k][0] : day;
    const length = nxt - at;
    if (count === 0) {
      zeros += length;
      run += length;
      free = Math.max(free, zeros);
    } else if (count === 1) {
      if (owner !== 0 && owner !== mix) run = zeros;
      owner = mix;
      run += length;
      zeros = 0;
    } else {
      owner = run = zeros = 0;
    }
    best[owner] = Math.max(best[owner], run);
    at = nxt;
  }
  let answer = -1, doctor = 0;
  for (let i = 1; i <= shifts.length; i++) {
    if (Math.max(free, best[i]) > answer) {
      answer = Math.max(free, best[i]);
      doctor = i;
    }
  }
  return [answer, doctor];
}

const shifts = [];
for (let i = 0; i < data[1]; i++) shifts.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(worstLeave(data[0], shifts).join(" "));
