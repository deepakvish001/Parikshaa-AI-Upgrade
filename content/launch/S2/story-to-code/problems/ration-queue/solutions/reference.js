const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One counter. A person starts at their arrival time or when the counter is
// free, whichever is later, and finishes s minutes after starting.
// Finish times stay below about 5 * 10^13, inside the exact range of a JS number.
function finishTimes(arrive, s) {
  const n = arrive.length;
  const finish = new Array(n).fill(0);
  let free = 0;
  for (let i = 0; i < n; i++) {
    const start = Math.max(arrive[i], free);
    finish[i] = start + s;
    free = finish[i];
  }
  return finish;
}

// The wait is the time in the queue before the counter starts on you.
function longestWait(arrive, finish, s) {
  let best = 0;
  for (let i = 0; i < arrive.length; i++) {
    const wait = finish[i] - arrive[i] - s;
    if (wait > best) best = wait;
  }
  return best;
}

const n = Number(data[0]);
const s = Number(data[1]);
const arrive = new Array(n);
for (let i = 0; i < n; i++) arrive[i] = Number(data[2 + i]);
const finish = finishTimes(arrive, s);
process.stdout.write(finish.join(" ") + "\n" + longestWait(arrive, finish, s) + "\n");
