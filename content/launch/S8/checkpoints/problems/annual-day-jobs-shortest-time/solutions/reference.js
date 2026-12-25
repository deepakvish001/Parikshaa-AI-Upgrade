const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rules holds [a, b]: job b waits for job a. Jobs are 1..n, time[0] is job 1.
function readyTime(n, time, rules) {
  const after = Array.from({ length: n }, () => []);
  const waiting = new Array(n).fill(0);
  for (const [a, b] of rules) {
    after[a - 1].push(b - 1);
    waiting[b - 1]++;
  }
  const start = new Array(n).fill(0);
  const order = [];
  for (let i = 0; i < n; i++) if (waiting[i] === 0) order.push(i);
  let best = 0;
  for (let head = 0; head < order.length; head++) {
    const job = order[head];
    const finish = start[job] + time[job];
    best = Math.max(best, finish);
    for (const other of after[job]) {
      start[other] = Math.max(start[other], finish);
      if (--waiting[other] === 0) order.push(other);
    }
  }
  return order.length === n ? best : -1;
}

const [n, m] = data;
const time = data.slice(2, 2 + n);
const rules = [];
for (let i = 0; i < m; i++) rules.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(readyTime(n, time, rules));
