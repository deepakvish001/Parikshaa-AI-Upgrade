const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the person numbers in queue order.
function sweetQueue(n, left, right) {
  const topDown = [1];
  for (let i = 0; i < topDown.length; i++) {
    const p = topDown[i];
    if (left[p]) topDown.push(left[p]);
    if (right[p]) topDown.push(right[p]);
  }
  const size = new Int32Array(n + 1);
  for (let i = n - 1; i >= 0; i--) {
    const p = topDown[i];
    size[p] = 1 + size[left[p]] + size[right[p]];
  }
  const order = [];
  const stack = [1];
  while (stack.length) {
    const p = stack.pop();
    order.push(p);
    let first = left[p];
    let second = right[p];
    if (size[second] < size[first] || !first) [first, second] = [second, first];
    if (second) stack.push(second);
    if (first) stack.push(first);
  }
  return order;
}

const n = data[0];
const left = [0];
const right = [0];
for (let p = 1; p <= n; p++) {
  left.push(data[2 * p - 1]);
  right.push(data[2 * p]);
}
console.log(sweetQueue(n, left, right).join(" "));
