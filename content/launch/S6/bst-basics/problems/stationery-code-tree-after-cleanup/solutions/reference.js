const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [kept, top code, levels].
function cleanUp(n, val, left, right, lo, hi) {
  let kept = 0, top = -1, levels = 0;
  const todo = [[1, 0]];
  while (todo.length > 0) {
    let [node, above] = todo.pop();
    if (lo <= val[node] && val[node] <= hi) {
      kept++;
      if (above === 0) top = val[node];
      above++;
      levels = Math.max(levels, above);
    }
    if (left[node]) todo.push([left[node], above]);
    if (right[node]) todo.push([right[node], above]);
  }
  return [kept, top, levels];
}

const n = data[0];
const val = [0], left = [0], right = [0];
for (let i = 1; i <= n; i++) {
  val.push(data[3 * i - 2]);
  left.push(data[3 * i - 1]);
  right.push(data[3 * i]);
}
console.log(cleanUp(n, val, left, right, data[data.length - 2], data[data.length - 1]).join(" "));
