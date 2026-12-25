const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// a, r and goal are BigInt. Return the first day (a BigInt) with total >= goal.
function firstDay(a, r, goal) {
  if (r === 1n) return (goal + a - 1n) / a;
  let term = a;
  let total = a;
  let day = 1n;
  while (total < goal) {
    day += 1n;
    term *= r;
    total += term;
  }
  return day;
}

const days = [];
for (let i = 0; i < Number(data[0]); i++) days.push(firstDay(BigInt(data[1 + 3 * i]), BigInt(data[2 + 3 * i]), BigInt(data[3 + 3 * i])));
console.log(days.join("\n"));
