const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// jobs[i] is [s, e]. Return [runs, busy minutes].
function millBlocks(n, q, jobs) {
  jobs.sort((a, b) => a[0] - b[0]);
  let [start, finish] = jobs[0];
  let runs = 1, total = 0;
  for (const [s, e] of jobs) {
    if (s <= finish + Math.floor((finish - start) / q)) {
      finish = Math.max(finish, e);
    } else {
      total += finish - start + Math.floor((finish - start) / q);
      runs++;
      start = s;
      finish = e;
    }
  }
  total += finish - start + Math.floor((finish - start) / q);
  return [runs, total];
}

const n = data[0];
const jobs = [];
for (let i = 0; i < n; i++) jobs.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(millBlocks(n, data[1], jobs).join(" "));
