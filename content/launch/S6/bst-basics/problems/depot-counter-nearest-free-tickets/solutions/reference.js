const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [low, high] for one passenger, -1 where there is none.
function nearTickets(n, val, left, right, x) {
  let node = 1, low = -1, high = -1;
  while (node !== 0) {
    const here = val[node];
    if (here === x) return [x, x];
    if (here < x) {
      low = here;
      node = right[node];
    } else {
      high = here;
      node = left[node];
    }
  }
  return [low, high];
}

const n = data[0];
const val = [0], left = [0], right = [0];
for (let i = 1; i <= n; i++) {
  val.push(data[3 * i - 2]);
  left.push(data[3 * i - 1]);
  right.push(data[3 * i]);
}
const out = [];
for (let i = 0; i < data[3 * n + 1]; i++) out.push(nearTickets(n, val, left, right, data[3 * n + 2 + i]).join(" "));
console.log(out.join("\n"));
