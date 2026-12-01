const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A NEW array of the days (counted from 1) whose points beat every earlier day.
// Day 1 always counts, and best starts at a real score: s[0].
function recordDays(s) {
  let best = s[0];
  const days = [1];
  for (let i = 1; i < s.length; i++) {
    if (s[i] <= best) continue;
    best = s[i];
    days.push(i + 1);
  }
  return days;
}

const n = Number(data[0]);
const s = [];
for (let i = 0; i < n; i++) s.push(Number(data[1 + i]));
const days = recordDays(s);
process.stdout.write(days.length + "\n" + days.join(" ") + "\n");
