const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// start[i], end[i] belong to meeting i + 1. Return [first, second], or [0, 0].
function firstClash(start, end) {
  const order = start.map((_, i) => i);
  order.sort((a, b) => start[a] - start[b] || end[a] - end[b] || a - b);
  for (let k = 1; k < order.length; k++) {
    const prev = order[k - 1];
    const cur = order[k];
    if (start[cur] < end[prev]) return [prev + 1, cur + 1];
  }
  return [0, 0];
}

const n = data[0];
const start = [];
const end = [];
for (let i = 0; i < n; i++) {
  start.push(data[2 * i + 1]);
  end.push(data[2 * i + 2]);
}
console.log(firstClash(start, end).join(" "));
