const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function pick(roll, length) {
  let drop = roll.length - length;
  const stack = [];
  for (const digit of roll) {
    while (drop > 0 && stack.length && stack[stack.length - 1] < digit) {
      stack.pop();
      drop--;
    }
    stack.push(digit);
  }
  return stack.slice(0, length);
}

function larger(x, i, y, j) {
  while (i < x.length && j < y.length && x[i] === y[j]) {
    i++;
    j++;
  }
  if (j === y.length) return i < x.length;
  return i < x.length && x[i] > y[j];
}

// a and b are strings of digits. Return the largest code of k digits.
function bestCode(a, b, k) {
  let best = "";
  for (let take = Math.max(0, k - b.length); take <= Math.min(k, a.length); take++) {
    const x = pick(a, take);
    const y = pick(b, k - take);
    const out = [];
    let i = 0;
    let j = 0;
    while (out.length < k) out.push(larger(x, i, y, j) ? x[i++] : y[j++]);
    const code = out.join("");
    if (code > best) best = code;
  }
  return best;
}

console.log(bestCode(data[1], data[2], Number(data[0])));
