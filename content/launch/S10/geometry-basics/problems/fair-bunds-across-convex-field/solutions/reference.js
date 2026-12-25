const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// m is a BigInt; stone i is at (x[i], y[i]), both BigInt. Return the number of fair bunds.
function countBunds(m, x, y) {
  const n = x.length;
  const pre = new Array(n).fill(0n);
  for (let turn = 0; turn < 2; turn++) {
    for (let k = 1; k < n; k++) {
      pre[k] = pre[k - 1] + (x[k - 1] - x[0]) * (y[k] - y[0]) - (y[k - 1] - y[0]) * (x[k] - x[0]);
    }
    if (pre[n - 1] >= 0n) break;
    x.reverse();
    y.reverse();
  }
  const whole = pre[n - 1];
  const part = (i, j) => pre[j] - pre[i] + (x[j] - x[0]) * (y[i] - y[0]) - (y[j] - y[0]) * (x[i] - x[0]);
  let good = 0, low = 0, high = 0;
  for (let i = 0; i < n; i++) {
    low = Math.max(low, i + 1);
    while (low < n && part(i, low) < m) low++;
    high = Math.max(high, i + 1);
    while (high < n && part(i, high) <= whole - m) high++;
    good += Math.max(0, high - low);
  }
  return good;
}

const n = Number(words[0]);
const x = [], y = [];
for (let i = 0; i < n; i++) {
  x.push(BigInt(words[2 + 2 * i]));
  y.push(BigInt(words[3 + 2 * i]));
}
console.log(countBunds(BigInt(words[1]), x, y));
