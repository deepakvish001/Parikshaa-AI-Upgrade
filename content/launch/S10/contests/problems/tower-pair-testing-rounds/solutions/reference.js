const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// n and c are BigInt values: the number of pairs can be very large.
function testRounds(n, c) {
  const pairs = (n * (n - 1n)) / 2n;
  if (pairs === 0n) return 0n;
  const half = n / 2n;
  const atOnce = c < half ? c : half;
  return (pairs + atOnce - 1n) / atOnce;
}

const answers = [];
for (let i = 0; i < Number(data[0]); i++) answers.push(String(testRounds(BigInt(data[1 + 2 * i]), BigInt(data[2 + 2 * i]))));
console.log(answers.join("\n"));
