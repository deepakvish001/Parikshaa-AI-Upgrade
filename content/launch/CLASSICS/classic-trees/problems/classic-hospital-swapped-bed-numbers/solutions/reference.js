const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Nodes 1..n, root 1, 0 means no child. Exchange the two wrong numbers in val.
function repairTree(n, val, left, right) {
  const stack = [];
  let x = 1, prev = 0, first = 0, second = 0;
  while (stack.length || x) {
    while (x) {
      stack.push(x);
      x = left[x];
    }
    x = stack.pop();
    if (prev && val[prev] > val[x]) {
      if (!first) first = prev;
      second = x;
    }
    prev = x;
    x = right[x];
  }
  [val[first], val[second]] = [val[second], val[first]];
}

const n = data[0];
const val = [0], left = [0], right = [0];
for (let i = 0; i < n; i++) {
  val.push(data[1 + 3 * i]);
  left.push(data[2 + 3 * i]);
  right.push(data[3 + 3 * i]);
}
const before = val.slice();
repairTree(n, val, left, right);
console.log(val.filter((v, i) => v !== before[i]).sort((a, b) => a - b).join(" "));
