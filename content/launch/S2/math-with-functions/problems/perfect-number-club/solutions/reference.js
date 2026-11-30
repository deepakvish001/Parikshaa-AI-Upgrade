const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Sum of the divisors of n that are smaller than n.
// n is at most 10^10 and the sum stays under 10^11, so a JavaScript Number is exact.
function properDivisorSum(n) {
  if (n === 1) return 0;
  let total = 1; // every n > 1 has the divisor 1; n itself is never added
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) {
      const partner = n / i;
      if (i === partner) total += i;
      else total += i + partner;
    }
  }
  return total;
}

function classify(n) {
  const s = properDivisorSum(n);
  if (s === n) return "PERFECT";
  if (s > n) return "ABUNDANT";
  return "DEFICIENT";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(classify(Number(data[1 + k])));
}
process.stdout.write(out.join("\n") + "\n");
