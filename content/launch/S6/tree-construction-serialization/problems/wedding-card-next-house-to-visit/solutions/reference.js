const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the next house after house 1, house 2, ..., house n.
function nextHouses(n, left, right) {
  const after = new Array(n + 1).fill(0);
  const stack = [1];
  let previous = 0;
  while (stack.length) {
    const house = stack.pop();
    after[previous] = house;
    previous = house;
    if (right[house]) stack.push(right[house]);
    if (left[house]) stack.push(left[house]);
  }
  return after.slice(1);
}

const n = data[0];
const left = [0];
const right = [0];
for (let h = 1; h <= n; h++) {
  left.push(data[2 * h - 1]);
  right.push(data[2 * h]);
}
console.log(nextHouses(n, left, right).join(" "));
