const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [found, looked]: found is 1 or 0, looked is the number of tags read.
function findToken(n, val, left, right, x) {
  let node = 1, looked = 0;
  while (node !== 0) {
    looked++;
    if (val[node] === x) return [1, looked];
    node = x < val[node] ? left[node] : right[node];
  }
  return [0, looked];
}

const n = data[0];
const val = [0], left = [0], right = [0];
for (let i = 1; i <= n; i++) {
  val.push(data[3 * i - 2]);
  left.push(data[3 * i - 1]);
  right.push(data[3 * i]);
}
console.log(findToken(n, val, left, right, data[data.length - 1]).join(" "));
