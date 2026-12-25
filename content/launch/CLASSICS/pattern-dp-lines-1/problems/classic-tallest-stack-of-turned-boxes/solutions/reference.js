const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// boxes[i] holds the three sides of carton i. Return the greatest height.
function tallestStack(boxes) {
  const order = boxes.map((box) => [...box].sort((a, b) => a - b));
  order.sort((p, q) => q[0] - p[0] || q[1] - p[1] || q[2] - p[2]);
  const best = new Array(order.length).fill(0);
  let answer = 0;
  for (let i = 0; i < order.length; i++) {
    let top = 0;
    for (let j = 0; j < i; j++) {
      if (order[j][1] >= order[i][1] && order[j][2] >= order[i][2] && best[j] > top) top = best[j];
    }
    best[i] = top + order[i][2];
    answer = Math.max(answer, best[i]);
  }
  return answer;
}

const boxes = [];
for (let i = 0; i < data[0]; i++) boxes.push(data.slice(1 + 3 * i, 4 + 3 * i));
console.log(tallestStack(boxes));
