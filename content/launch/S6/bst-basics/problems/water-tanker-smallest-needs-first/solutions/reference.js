const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [served, left over].
function homesServed(n, val, left, right, w) {
  const stack = [];
  let node = 1, served = 0;
  while (stack.length > 0 || node) {
    while (node) {
      stack.push(node);
      node = left[node];
    }
    node = stack.pop();
    if (val[node] > w) break;
    w -= val[node];
    served++;
    node = right[node];
  }
  return [served, w];
}

const n = data[0];
const val = [0], left = [0], right = [0];
for (let i = 1; i <= n; i++) {
  val.push(data[3 * i - 2]);
  left.push(data[3 * i - 1]);
  right.push(data[3 * i]);
}
console.log(homesServed(n, val, left, right, data[data.length - 1]).join(" "));
