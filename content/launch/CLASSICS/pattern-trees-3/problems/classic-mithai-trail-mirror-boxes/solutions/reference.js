const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// digit is indexed 1..n; up[i] is the box before box i, for i = 2..n. Return the count.
function mirrorTrails(n, digit, up) {
  const first = new Int32Array(n + 1);
  const after = new Int32Array(n + 1);
  for (let box = 2; box <= n; box++) {
    after[box] = first[up[box]];
    first[up[box]] = box;
  }
  let total = 0;
  const todo = [1];
  const mask = new Int32Array(n + 1);
  while (todo.length) {
    const box = todo.pop();
    mask[box] ^= 1 << digit[box];
    if (!first[box] && !(mask[box] & (mask[box] - 1))) total++;
    for (let child = first[box]; child; child = after[child]) {
      mask[child] = mask[box];
      todo.push(child);
    }
  }
  return total;
}

const n = data[0];
const digit = [0, ...data.slice(1, n + 1)];
const up = [0, 0, ...data.slice(n + 1)];
console.log(String(mirrorTrails(n, digit, up)));
