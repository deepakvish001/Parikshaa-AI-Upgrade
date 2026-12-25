const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Pumps are 1..n, pump 1 is the start, 0 means no channel. Return the totals of lines 0, 1, 2, ...
function lineTotals(n, crates, left, right) {
  const total = [];
  const stack = [[1, 0]];
  while (stack.length) {
    let [pump, line] = stack.pop();
    if (line === total.length) total.push(0);
    while (pump) {
      total[line] += crates[pump];
      if (left[pump]) stack.push([left[pump], line + 1]);
      pump = right[pump];
    }
  }
  return total;
}

const n = data[0];
const crates = [0], left = [0], right = [0];
for (let i = 1; i <= n; i++) {
  crates.push(data[3 * i - 2]);
  left.push(data[3 * i - 1]);
  right.push(data[3 * i]);
}
const total = lineTotals(n, crates, left, right);
console.log(total.length);
console.log(total.join(" "));
