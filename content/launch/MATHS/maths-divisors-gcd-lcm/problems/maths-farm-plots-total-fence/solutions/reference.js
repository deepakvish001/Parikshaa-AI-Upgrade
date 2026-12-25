const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function totalFence(n) {
  let total = 0;
  for (let a = 1; a * a <= n; a++) {
    if (n % a === 0) total += 2 * (a + n / a);
  }
  return total;
}

console.log(totalFence(data[0]));
