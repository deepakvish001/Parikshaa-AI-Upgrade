const formula = require("fs").readFileSync(0, "utf8").trim();

// Return [name, total] pairs in alphabetical order; totals are BigInt, as they can pass 2^53.
function atomCounts(formula) {
  const total = new Map();
  const outer = [1n];
  let pending = 1n;
  let i = formula.length - 1;
  const isDigit = (c) => c >= "0" && c <= "9";
  while (i >= 0) {
    let j = i;
    const c = formula[i];
    if (isDigit(c)) {
      while (j > 0 && isDigit(formula[j - 1])) j--;
      pending = BigInt(formula.slice(j, i + 1));
    } else if (c === ")") {
      outer.push(outer[outer.length - 1] * pending);
      pending = 1n;
    } else if (c === "(") {
      outer.pop();
      pending = 1n;
    } else {
      while (formula[j] >= "a" && formula[j] <= "z") j--;
      const name = formula.slice(j, i + 1);
      total.set(name, (total.get(name) || 0n) + outer[outer.length - 1] * pending);
      pending = 1n;
    }
    i = j - 1;
  }
  return [...total.keys()].sort().map((name) => [name, total.get(name)]);
}

console.log(atomCounts(formula).map(([name, amount]) => `${name} ${amount}`).join("\n"));
