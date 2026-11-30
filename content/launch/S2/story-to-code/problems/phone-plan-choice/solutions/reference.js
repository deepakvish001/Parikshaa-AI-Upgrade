const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Count only the days with data: the daily plan charges d for each of them.
// d * days is at most 3 * 10^10, well inside the exact range of a JS number.
function choosePlan(d, m, used) {
  let days = 0;
  for (let i = 0; i < used.length; i++) {
    if (used[i] === 1) days++;
  }
  const daily = d * days;
  if (daily < m) return { cost: daily, name: "DAILY" };
  if (m < daily) return { cost: m, name: "MONTHLY" };
  return { cost: m, name: "SAME" };
}

const d = Number(data[0]);
const m = Number(data[1]);
const used = new Array(30);
for (let i = 0; i < 30; i++) used[i] = Number(data[2 + i]);
const c = choosePlan(d, m, used);
process.stdout.write(c.cost + " " + c.name + "\n");
