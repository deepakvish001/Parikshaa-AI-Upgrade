const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// n is at most 10^12, far below 2^53, so plain numbers stay exact.
function largestPrimeFactor(n) {
  let answer = 1;
  while (n % 2 === 0) {
    answer = 2;
    n /= 2;
  }
  for (let i = 3; i * i <= n; i += 2) {
    while (n % i === 0) {
      answer = i;
      n /= i;
    }
  }
  // Whatever is left and bigger than 1 is a prime, and the biggest one.
  if (n > 1) answer = n;
  return answer;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  out.push(String(largestPrimeFactor(Number(data[k]))));
}
process.stdout.write(out.join("\n") + "\n");
