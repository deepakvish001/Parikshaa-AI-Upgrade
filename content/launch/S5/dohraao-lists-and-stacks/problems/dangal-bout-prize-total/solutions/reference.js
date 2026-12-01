const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((w) => w.length > 0);

function minPrize(s) {
  // The stack keeps the wrestlers that still wait for a stronger neighbour on the right.
  // From bottom to top their strengths go strictly down. The total stays below 2^53, so a Number is exact.
  const stack = [];
  let total = 0;
  for (const x of s) {
    while (stack.length > 0 && stack[stack.length - 1] <= x) {
      stack.pop();
      // The popped wrestler loses to the weaker of its two stronger neighbours.
      total += stack.length > 0 ? Math.min(stack[stack.length - 1], x) : x;
    }
    stack.push(x);
  }
  while (stack.length > 1) {
    stack.pop();
    total += stack[stack.length - 1];
  }
  return total;
}

const n = Number(data[0]);
const s = [];
for (let i = 0; i < n; i++) s.push(Number(data[1 + i]));
process.stdout.write(String(minPrize(s)) + "\n");
