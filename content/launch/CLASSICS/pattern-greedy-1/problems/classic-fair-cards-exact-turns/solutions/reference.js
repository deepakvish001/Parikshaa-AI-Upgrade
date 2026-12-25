const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// values holds the n numbers on the cards. Return the largest total.
function bestTotal(n, k, values) {
  const sorted = Int32Array.from(values).sort();
  let total = 0;
  let smallest = 1000000000;
  for (let i = 0; i < n; i++) {
    let value = sorted[i];
    if (value < 0 && k > 0) {
      value = -value;
      k--;
    }
    total += value;
    smallest = Math.min(smallest, Math.abs(value));
  }
  if (k % 2 === 1) total -= 2 * smallest;
  return total;
}

const n = data[0];
const k = data[1];
console.log(String(bestTotal(n, k, data.slice(2, 2 + n))));
