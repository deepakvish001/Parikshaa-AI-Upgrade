const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// left[i] and right[i] are the junctions below i, 0 for none. Return the number of steps.
function longestZigzag(n, left, right) {
  // TODO: your code here
  return 0;
}

const n = data[0];
const left = new Array(n + 1).fill(0);
const right = new Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) {
  left[i] = data[2 * i - 1];
  right[i] = data[2 * i];
}
console.log(longestZigzag(n, left, right));
