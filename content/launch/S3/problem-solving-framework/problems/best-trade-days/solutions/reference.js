// Prices are at most 10^9, so every value and profit is exact in a Number.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let low = Number(data[1]);
let lowDay = 1;
let best = 0;
let buy = 0;
let sell = 0;
for (let day = 1; day <= n; day++) {
  const p = Number(data[day]);
  if (p - low > best) {
    best = p - low;
    buy = lowDay;
    sell = day;
  }
  if (p < low) {
    low = p;
    lowDay = day;
  }
}
process.stdout.write(`${best} ${buy} ${sell}\n`);
