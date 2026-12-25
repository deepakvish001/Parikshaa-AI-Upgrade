const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// n is a BigInt: it can be larger than 2^53.
function fewestSteps(n) {
  let steps = 0;
  while (n > 1n) {
    if ((n & 1n) === 0n) n >>= 1n;
    else if (n === 3n || (n & 3n) === 1n) n -= 1n;
    else n += 1n;
    steps++;
  }
  return steps;
}

console.log(data.slice(1).map((word) => fewestSteps(BigInt(word))).join(" "));
