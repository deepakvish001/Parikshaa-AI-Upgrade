const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One left-to-right pass with a stack: whenever the top is a and the next dot is b, the pair
// "ab" is removed. Returns [the dots that are left, the number of pairs removed].
function removePairs(s, a, b) {
  const stack = [];
  let removed = 0;
  for (const c of s) {
    if (stack.length > 0 && stack[stack.length - 1] === a && c === b) {
      stack.pop();
      removed++;
    } else {
      stack.push(c);
    }
  }
  return [stack, removed];
}

// Remove the pair that pays more first, then the other pair from what is left.
// Totals reach 2.5 * 10^14, below 2^53, so Numbers are exact.
function bestPoints(s, x, y) {
  if (x >= y) {
    const [rest, k1] = removePairs(s, "R", "G");
    const [, k2] = removePairs(rest, "G", "R");
    return k1 * x + k2 * y;
  }
  const [rest, k1] = removePairs(s, "G", "R");
  const [, k2] = removePairs(rest, "R", "G");
  return k1 * y + k2 * x;
}

console.log(String(bestPoints(data[2], Number(data[0]), Number(data[1]))));
