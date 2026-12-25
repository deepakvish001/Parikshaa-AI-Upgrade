const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Ride i is driver[i] during [start[i], end[i]). Return [total, longest].
function busyMinutes(n, k, driver, start, end) {
  const rides = driver.map((d, i) => [d, start[i], end[i]]);
  rides.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const events = [];
  let i = 0;
  while (i < n) {
    const [d, left] = rides[i];
    let right = rides[i][2];
    i++;
    while (i < n && rides[i][0] === d && rides[i][1] <= right) {
      right = Math.max(right, rides[i][2]);
      i++;
    }
    events.push([left, 1], [right, -1]);
  }
  events.sort((a, b) => a[0] - b[0]);
  let total = 0;
  let best = 0;
  let run = 0;
  let count = 0;
  let last = 0;
  for (const [time, change] of events) {
    if (time > last) {
      if (count >= k) {
        total += time - last;
        run += time - last;
        best = Math.max(best, run);
      } else {
        run = 0;
      }
      last = time;
    }
    count += change;
  }
  return [total, best];
}

const n = data[0];
const k = data[1];
const driver = [];
const start = [];
const end = [];
for (let i = 0; i < n; i++) {
  driver.push(data[2 + 3 * i]);
  start.push(data[3 + 3 * i]);
  end.push(data[4 + 3 * i]);
}
console.log(busyMinutes(n, k, driver, start, end).join(" "));
