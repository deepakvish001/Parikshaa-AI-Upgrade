const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a new array: box i holds the profit of day i (earn - cost, can be negative).
function buildProfit(cost, earn) {
  const n = cost.length;
  const profit = new Array(n).fill(0);
  // TODO: your code here
  return profit;
}

// Return the sum of all profits.
function totalProfit(profit) {
  // TODO: your code here
  return 0;
}

// Return the index of the largest profit. On a tie, the first such day.
function bestDayIndex(profit) {
  // TODO: your code here
  return 0;
}

// Return the length of the longest run of days in a row with profit > 0.
function longestRun(profit) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const cost = new Array(n), earn = new Array(n);
for (let i = 0; i < n; i++) cost[i] = Number(data[1 + i]);
for (let i = 0; i < n; i++) earn[i] = Number(data[1 + n + i]);
const profit = buildProfit(cost, earn);
process.stdout.write(totalProfit(profit) + " " + (bestDayIndex(profit) + 1) + " " + longestRun(profit) + "\n");
