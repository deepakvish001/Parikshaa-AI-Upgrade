const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function kthWeight(n, val, left, right, k) {
  const stack = [];
  let node = 1;
  while (true) {
    while (node !== 0) {
      stack.push(node);
      node = left[node];
    }
    node = stack.pop();
    k--;
    if (k === 0) return val[node];
    node = right[node];
  }
}

const n = data[0];
const val = [0], left = [0], right = [0];
for (let i = 1; i <= n; i++) {
  val.push(data[3 * i - 2]);
  left.push(data[3 * i - 1]);
  right.push(data[3 * i]);
}
console.log(kthWeight(n, val, left, right, data[data.length - 1]));
