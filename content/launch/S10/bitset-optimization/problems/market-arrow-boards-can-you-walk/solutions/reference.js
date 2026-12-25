const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function canWalk(n, arrows, questions) {
  arrows.sort((x, y) => x[0] - y[0]);
  const q = questions.length;
  const answer = [];
  const bits = new Int32Array((n + 1) * 64);
  for (let start = 0; start < q; start += 2048) {
    const size = Math.min(2048, q - start);
    bits.fill(0);
    for (let j = 0; j < size; j++) bits[questions[start + j][0] * 64 + (j >> 5)] |= 1 << (j & 31);
    for (const [u, v] of arrows) {
      for (let w = 0; w < 64; w++) bits[v * 64 + w] |= bits[u * 64 + w];
    }
    for (let j = 0; j < size; j++) answer.push((bits[questions[start + j][1] * 64 + (j >> 5)] >>> (j & 31)) & 1);
  }
  return answer.join("");
}

const [n, m, q] = data;
const arrows = [];
for (let i = 0; i < m; i++) arrows.push([data[3 + 2 * i], data[4 + 2 * i]]);
const questions = [];
for (let j = 0; j < q; j++) questions.push([data[3 + 2 * m + 2 * j], data[4 + 2 * m + 2 * j]]);
console.log(canWalk(n, arrows, questions));
