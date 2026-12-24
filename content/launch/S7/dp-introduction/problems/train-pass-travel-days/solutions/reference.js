const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestPasses(days, a, b, c) {
  const money = new Array(days.length + 1).fill(0);
  let week = 0;
  let month = 0;
  for (let i = 0; i < days.length; i++) {
    while (days[week] <= days[i] - 7) week++;
    while (days[month] <= days[i] - 30) month++;
    money[i + 1] = Math.min(money[i] + a, money[week] + b, money[month] + c);
  }
  return money[days.length];
}

console.log(cheapestPasses(data.slice(4), data[1], data[2], data[3]));
