const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A new array: box i holds the profit of day i, which can be negative.
function buildProfit(cost, earn) {
  const n = cost.length;
  const profit = new Array(n).fill(0);
  for (let i = 0; i < n; i++) profit[i] = earn[i] - cost[i];
  return profit;
}

function totalProfit(profit) {
  let total = 0;
  for (const x of profit) total += x;
  return total;
}

// Move only on a strictly bigger profit, so the first of tied days stays.
function bestDayIndex(profit) {
  let best = 0;
  for (let i = 1; i < profit.length; i++) if (profit[i] > profit[best]) best = i;
  return best;
}

// run = profit days in a row ending today. A day with profit 0 or less ends the run.
function longestRun(profit) {
  let longest = 0, run = 0;
  for (let i = 0; i < profit.length; i++) {
    if (profit[i] > 0) run++;
    else run = 0;
    if (run > longest) longest = run;
  }
  return longest;
}

const n = Number(data[0]);
const cost = new Array(n), earn = new Array(n);
for (let i = 0; i < n; i++) cost[i] = Number(data[1 + i]);
for (let i = 0; i < n; i++) earn[i] = Number(data[1 + n + i]);
const profit = buildProfit(cost, earn);
process.stdout.write(totalProfit(profit) + " " + (bestDayIndex(profit) + 1) + " " + longestRun(profit) + "\n");
