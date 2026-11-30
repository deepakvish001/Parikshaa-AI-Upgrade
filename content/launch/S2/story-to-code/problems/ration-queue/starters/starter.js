const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the time each person leaves the counter, in queue order.
function finishTimes(arrive, s) {
  const n = arrive.length;
  const finish = new Array(n).fill(0);
  // TODO: your code here
  return finish;
}

// Return the longest time anyone stood in the queue before being served.
function longestWait(arrive, finish, s) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const s = Number(data[1]);
const arrive = new Array(n);
for (let i = 0; i < n; i++) arrive[i] = Number(data[2 + i]);
const finish = finishTimes(arrive, s);
process.stdout.write(finish.join(" ") + "\n" + longestWait(arrive, finish, s) + "\n");
