const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w[i] grams of kind i (1-based). Return n triples [p, x, q].
function packBoxes(n, W, w) {
  const small = [];
  const big = [];
  for (let i = 1; i <= n; i++) (w[i] <= W ? small : big).push(i);
  const boxes = [];
  for (let b = 0; b < n; b++) {
    let p, q, x;
    if (small.length > 0) {
      p = small.pop();
      x = w[p];
      q = p;
      if (x < W) {
        q = big[big.length - 1];
        w[q] -= W - x;
      }
    } else {
      p = q = big[big.length - 1];
      x = W;
      w[p] -= W;
    }
    if (big.length > 0 && w[big[big.length - 1]] <= W) {
      const last = big.pop();
      if (w[last] > 0) small.push(last);
    }
    boxes.push([p, x, q]);
  }
  return boxes;
}

const n = data[0];
const W = data[1];
console.log(packBoxes(n, W, [0, ...data.slice(2)]).map((box) => box.join(" ")).join("\n"));
