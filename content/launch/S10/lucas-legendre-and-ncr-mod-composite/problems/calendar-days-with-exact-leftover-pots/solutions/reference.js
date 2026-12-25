const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// a and b are BigInt, p and x are numbers. Return a BigInt.
function countDays(a, b, p, x) {
  const divisors = [];
  for (let d = 1; d <= x; d++) if (x % d === 0) divisors.push(d);
  const index = new Map(divisors.map((d, i) => [d, i]));
  const steps = divisors.map((d) => divisors.filter((c) => c <= p && d % c === 0).map((c) => [c, index.get(d / c)]));
  const open = [divisors.map((d) => (d === 1 ? 1n : 0n))];
  const base = BigInt(p);
  const below = (limit) => {
    const digits = [];
    for (; limit > 0n; limit /= base) digits.push(Number(limit % base));
    while (open.length < digits.length) {
      const last = open[open.length - 1];
      open.push(steps.map((step) => step.reduce((sum, [, j]) => sum + last[j], 0n)));
    }
    let need = x;
    let total = 0n;
    for (let rest = digits.length - 1; rest >= 0; rest--) {
      const digit = digits[rest];
      for (const [c, j] of steps[index.get(need)]) if (c <= digit) total += open[rest][j];
      if (need % (digit + 1)) break;
      need /= digit + 1;
    }
    return total;
  };
  return below(b + 1n) - below(a);
}

for (let i = 0; i < Number(data[0]); i++) {
  const [a, b, p, x] = data.slice(1 + 4 * i, 5 + 4 * i);
  console.log(countDays(BigInt(a), BigInt(b), Number(p), Number(x)).toString());
}
