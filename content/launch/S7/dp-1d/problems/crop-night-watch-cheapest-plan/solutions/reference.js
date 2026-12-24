const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestWatch(cost) {
  let before = 0, last = 0;
  for (const price of cost) {
    const now = price + Math.min(before, last);
    before = last;
    last = now;
  }
  return Math.min(before, last);
}

console.log(cheapestWatch(data.slice(1)));
