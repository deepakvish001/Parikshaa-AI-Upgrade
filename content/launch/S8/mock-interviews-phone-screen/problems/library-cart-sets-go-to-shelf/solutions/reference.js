const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// need[s] for s = 1..m. Return the series left on the cart, bottom first.
function leftOnCart(n, m, need, book) {
  const stack = [];
  for (const s of book) {
    if (stack.length && stack[stack.length - 1][0] === s) stack[stack.length - 1][1]++;
    else stack.push([s, 1]);
    if (stack[stack.length - 1][1] === need[s]) stack.pop();
  }
  const left = [];
  for (const [s, together] of stack) for (let j = 0; j < together; j++) left.push(s);
  return left;
}

const n = data[0];
const m = data[1];
const need = [0, ...data.slice(2, 2 + m)];
const left = leftOnCart(n, m, need, data.slice(2 + m));
console.log(left.length);
if (left.length) console.log(left.join(" "));
