const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// result has n characters W, L or D. Return the longest balanced length, or 0.
function longestSpell(n, p, q, result) {
  const first = new Map([[0, 0]]);
  let total = 0;
  let best = 0;
  for (let i = 1; i <= n; i++) {
    if (result[i - 1] === "W") total += q;
    else if (result[i - 1] === "L") total -= p;
    if (first.has(total)) best = Math.max(best, i - first.get(total));
    else first.set(total, i);
  }
  return best;
}

console.log(longestSpell(Number(data[0]), Number(data[1]), Number(data[2]), data[3]));
