const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return { cost, name }: the cheaper plan's cost and "DAILY", "MONTHLY" or "SAME".
function choosePlan(d, m, used) {
  // TODO: your code here
  return { cost: 0, name: "SAME" };
}

const d = Number(data[0]);
const m = Number(data[1]);
const used = new Array(30);
for (let i = 0; i < 30; i++) used[i] = Number(data[2 + i]);
const c = choosePlan(d, m, used);
process.stdout.write(c.cost + " " + c.name + "\n");
