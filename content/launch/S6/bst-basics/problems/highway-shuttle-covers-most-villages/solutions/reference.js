const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [count, first milestone].
function bestRun(n, val, left, right, d) {
  const a = [], stack = [];
  let node = 1;
  while (stack.length > 0 || node) {
    while (node) {
      stack.push(node);
      node = left[node];
    }
    node = stack.pop();
    a.push(val[node]);
    node = right[node];
  }
  let best = 0, first = 0, start = 0;
  for (let end = 0; end < n; end++) {
    while (a[end] - a[start] > d) start++;
    if (end - start + 1 > best) {
      best = end - start + 1;
      first = a[start];
    }
  }
  return [best, first];
}

const n = data[0];
const val = [0], left = [0], right = [0];
for (let i = 1; i <= n; i++) {
  val.push(data[3 * i - 2]);
  left.push(data[3 * i - 1]);
  right.push(data[3 * i]);
}
console.log(bestRun(n, val, left, right, data[data.length - 1]).join(" "));
