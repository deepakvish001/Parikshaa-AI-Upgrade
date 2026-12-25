const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Batch i has c[i] pallets of level e[i]. Return the n heights.
function towerHeights(n, e, c) {
  const tower = new Int32Array(32 * n + 5);
  let size = 0;
  const out = new Array(n);
  const leftOver = [];
  for (let i = 0; i < n; i++) {
    let level = e[i], amount = c[i];
    while (amount > 0) {
      if (size > 0 && tower[size - 1] === level) {
        size--;
        let up = level + 1;
        while (size > 0 && tower[size - 1] === up) {
          size--;
          up++;
        }
        tower[size++] = up;
        amount--;
      }
      if (amount & 1) leftOver.push(level);
      amount >>= 1;
      level++;
    }
    while (leftOver.length) tower[size++] = leftOver.pop();
    out[i] = size;
  }
  return out;
}

const n = data[0];
const e = [], c = [];
for (let i = 0; i < n; i++) {
  e.push(data[1 + 2 * i]);
  c.push(data[2 + 2 * i]);
}
console.log(towerHeights(n, e, c).join(" "));
