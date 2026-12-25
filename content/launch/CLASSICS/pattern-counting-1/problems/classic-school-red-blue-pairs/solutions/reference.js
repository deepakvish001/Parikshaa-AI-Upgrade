const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// call = [1, i, v] or [2, t]; i starts from 1. Return the answers of kind 2.
function pairCounts(red, blue, calls) {
  const have = new Map();
  const change = (score, by) => have.set(score, (have.get(score) || 0) + by);
  for (const score of blue) change(score, 1);
  const answers = [];
  for (const call of calls) {
    if (call[0] === 1) {
      const i = call[1] - 1;
      change(blue[i], -1);
      blue[i] += call[2];
      change(blue[i], 1);
    } else {
      let total = 0;
      for (const r of red) total += have.get(call[1] - r) || 0;
      answers.push(total);
    }
  }
  return answers;
}

const [n, m, q] = data;
const red = data.slice(3, 3 + n);
const blue = data.slice(3 + n, 3 + n + m);
let at = 3 + n + m;
const calls = [];
for (let c = 0; c < q; c++) {
  const size = data[at] === 1 ? 3 : 2;
  calls.push(data.slice(at, at + size));
  at += size;
}
console.log(pairCounts(red, blue, calls).join("\n"));
