const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// n is a number, x is a number and L is a BigInt. Return an array of BigInt answers.
function countStrides(n, questions) {
  const primes = [];
  let rest = n;
  for (let d = 2; d * d <= rest; d++) {
    if (rest % d !== 0) continue;
    primes.push(d);
    while (rest % d === 0) rest /= d;
  }
  if (rest > 1) primes.push(rest);
  return questions.map(([x, last]) => {
    let terms = [[1, 1n]];
    for (const p of primes) {
      let power = p;
      while (n % power === 0 && x % power === 0) power *= p;
      if (n % power !== 0) continue;
      terms = terms.concat(terms.map(([v, s]) => [v * power, -s]));
    }
    let total = 0n;
    for (const [v, s] of terms) total += s * (last / BigInt(v));
    return total;
  });
}

const n = Number(data[0]);
const q = Number(data[1]);
const questions = [];
for (let j = 0; j < q; j++) questions.push([Number(data[2 + 2 * j]), BigInt(data[3 + 2 * j])]);
console.log(countStrides(n, questions).join("\n"));
