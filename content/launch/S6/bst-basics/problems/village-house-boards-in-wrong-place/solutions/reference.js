const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function wrongBoards(n, val, left, right) {
  let total = 0;
  const todo = [[1, 0, 1000000001]];
  while (todo.length > 0) {
    const [node, low, high] = todo.pop();
    if (val[node] <= low || val[node] >= high) total++;
    if (left[node]) todo.push([left[node], low, Math.min(high, val[node])]);
    if (right[node]) todo.push([right[node], Math.max(low, val[node]), high]);
  }
  return total;
}

const n = data[0];
const val = [0], left = [0], right = [0];
for (let i = 1; i <= n; i++) {
  val.push(data[3 * i - 2]);
  left.push(data[3 * i - 1]);
  right.push(data[3 * i]);
}
console.log(wrongBoards(n, val, left, right));
