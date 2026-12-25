const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// piles: three lists of [minutes, fee per minute], top slip first. Return the smallest total fee.
function leastFees(piles) {
  const blocks = [];
  for (const pile of piles) {
    const stack = [];
    for (const [d, w] of pile) {
      let minutes = d, rate = w, inside = d * w;
      while (stack.length && rate * stack[stack.length - 1][0] > stack[stack.length - 1][1] * minutes) {
        const top = stack.pop();
        inside += top[2] + rate * top[0];
        minutes += top[0];
        rate += top[1];
      }
      stack.push([minutes, rate, inside]);
    }
    for (const b of stack) blocks.push(b);
  }
  blocks.sort((x, y) => y[1] * x[0] - x[1] * y[0]);
  let clock = 0, total = 0;
  for (const [minutes, rate, inside] of blocks) {
    total += rate * clock + inside;
    clock += minutes;
  }
  return total;
}

let at = 3;
const piles = data.slice(0, 3).map((size) => {
  const pile = [];
  for (let i = 0; i < size; i++, at += 2) pile.push([data[at], data[at + 1]]);
  return pile;
});
console.log(String(leastFees(piles)));
