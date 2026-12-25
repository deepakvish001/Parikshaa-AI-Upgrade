const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countStacks(n, d, m) {
  let total = 0;
  let k = 2;
  let rest = n - d;
  while (rest >= k * m) {
    if (rest % k === 0) total++;
    rest -= d * k;
    k++;
  }
  return total;
}

console.log(String(countStacks(data[0], data[1], data[2])));
