const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest starting health.
function startHealth(goal, change) {
  let total = 0, lowest = 0;
  for (const c of change) {
    total += c;
    lowest = Math.min(lowest, total);
  }
  return Math.max(1 - lowest, goal - total);
}

console.log(String(startHealth(data[1], data.slice(2))));
