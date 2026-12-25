const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// kinds[i] is true for a start line. Return the own time of each job 0..n-1.
function selfTimes(n, ids, kinds, times) {
  const total = new Array(n).fill(0);
  const running = [];
  let last = 0;
  for (let i = 0; i < ids.length; i++) {
    const t = times[i];
    if (kinds[i]) {
      if (running.length) total[running[running.length - 1]] += t - last;
      running.push(ids[i]);
      last = t;
    } else {
      total[running.pop()] += t + 1 - last;
      last = t + 1;
    }
  }
  return total;
}

const n = Number(data[0]);
const ids = [], kinds = [], times = [];
for (let i = 2; i < data.length; i += 3) {
  ids.push(Number(data[i]));
  kinds.push(data[i + 1] === "start");
  times.push(Number(data[i + 2]));
}
console.log(selfTimes(n, ids, kinds, times).join(" "));
