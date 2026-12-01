const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Divisors come in pairs (i, n / i). Walk i while i * i <= n.
// n is at most 10^10, so a JavaScript Number holds it and every i * i exactly.
function countDivisors(n) {
  let count = 0;
  for (let i = 1; i * i <= n; i++) {
    if (n % i === 0) {
      const partner = n / i;
      if (i === partner) count += 1;
      else count += 2;
    }
  }
  return count;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const n = Number(data[1 + k]);
  out.push(String(countDivisors(n)));
}
process.stdout.write(out.join("\n") + "\n");
