const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a NEW array of the days (counted from 1) whose points beat every earlier day.
// Day 1 always counts.
function recordDays(s) {
  const days = [];
  // TODO: your code here
  return days;
}

const n = Number(data[0]);
const s = [];
for (let i = 0; i < n; i++) s.push(Number(data[1 + i]));
const days = recordDays(s);
process.stdout.write(days.length + "\n" + days.join(" ") + "\n");
