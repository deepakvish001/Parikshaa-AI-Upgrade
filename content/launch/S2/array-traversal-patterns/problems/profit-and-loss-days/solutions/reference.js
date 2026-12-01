const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Add up the days that ended above 0. The sums stay below 2^53, so plain numbers are exact.
function totalProfit(a) {
  let profit = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] > 0) profit += a[i];
  }
  return profit;
}

// Add up the days that ended below 0, as positive amounts: a day of -450 is a loss of 450.
function totalLoss(a) {
  let loss = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] < 0) loss += -a[i];
  }
  return loss;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const profit = totalProfit(a);
const loss = totalLoss(a);
process.stdout.write(profit + " " + loss + " " + (profit - loss) + "\n");
