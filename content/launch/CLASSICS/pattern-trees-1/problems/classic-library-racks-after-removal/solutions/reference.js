const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// left[u], right[u] are the racks under u (0 = none). Return the tops in order.
function chartTops(n, left, right, gone) {
  const removed = new Uint8Array(n + 1);
  const loose = new Uint8Array(n + 1);
  for (const rack of gone) removed[rack] = 1;
  const tops = [];
  const stack = [1];
  loose[1] = 1;
  while (stack.length) {
    const u = stack.pop();
    if (loose[u] && !removed[u]) tops.push(u);
    for (const v of [right[u], left[u]]) {
      if (v) {
        loose[v] = removed[u];
        stack.push(v);
      }
    }
  }
  return tops;
}

const n = data[0];
const left = new Array(n + 1).fill(0);
const right = new Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) {
  left[i] = data[2 * i - 1];
  right[i] = data[2 * i];
}
const gone = data.slice(2 * n + 2, 2 * n + 2 + data[2 * n + 1]);
const tops = chartTops(n, left, right, gone);
console.log(tops.length);
if (tops.length) console.log(tops.join(" "));
