const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// left[i] and right[i] are the junctions below i, 0 for none. Return the number of steps.
function longestZigzag(n, left, right) {
  const came = new Int32Array(n + 1);
  const run = new Int32Array(n + 1);
  const order = [1];
  let best = 0;
  for (let i = 0; i < order.length; i++) {
    const node = order[i];
    for (let side = 1; side <= 2; side++) {
      const child = side === 1 ? left[node] : right[node];
      if (child) {
        came[child] = side;
        run[child] = came[node] === side ? 1 : run[node] + 1;
        best = Math.max(best, run[child]);
        order.push(child);
      }
    }
  }
  return best;
}

const n = data[0];
const left = new Array(n + 1).fill(0);
const right = new Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) {
  left[i] = data[2 * i - 1];
  right[i] = data[2 * i];
}
console.log(longestZigzag(n, left, right));
