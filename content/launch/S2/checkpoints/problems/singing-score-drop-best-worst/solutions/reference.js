const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fairScore(a) {
  let total = 0;
  let low = a[0];
  let high = a[0];
  for (const x of a) {
    total += x;
    if (x < low) low = x;
    if (x > high) high = x;
  }
  return total - low - high;
}

console.log(fairScore(data.slice(1, data[0] + 1)));
