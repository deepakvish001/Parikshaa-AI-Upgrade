const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the sum of the days that ended above 0.
function totalProfit(a) {
  let profit = 0;
  // TODO: your code here
  return profit;
}

// Return the sum of the days that ended below 0, as a positive amount.
function totalLoss(a) {
  let loss = 0;
  // TODO: your code here
  return loss;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const profit = totalProfit(a);
const loss = totalLoss(a);
process.stdout.write(profit + " " + loss + " " + (profit - loss) + "\n");
