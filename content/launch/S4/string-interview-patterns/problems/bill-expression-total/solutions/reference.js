const lines = require("fs").readFileSync(0, "utf8").split("\n");
// One pass with a running term: total holds the closed terms, term is the term being built,
// with its sign. * multiplies the term; + or - closes it and starts a new one.
// Terms reach 10^18, beyond 2^53, so the arithmetic uses BigInt.
function evaluate(s) {
  let total = 0n, term = 0n;
  let op = "+";
  let i = 0;
  const n = s.length;
  while (i < n) {
    const c = s.charCodeAt(i);
    if (c === 32) {
      i++;
    } else if (c >= 48 && c <= 57) {
      let j = i;
      while (j < n && s.charCodeAt(j) >= 48 && s.charCodeAt(j) <= 57) j++;
      const x = j - i <= 15 ? BigInt(Number(s.slice(i, j))) : BigInt(s.slice(i, j));
      i = j;
      if (op === "*") {
        term = term * x;
      } else {
        total += term;
        term = op === "+" ? x : -x;
      }
    } else {
      op = s[i];
      i++;
    }
  }
  return total + term;
}

const t = parseInt(lines[0], 10);
const out = [];
for (let k = 1; k <= t; k++) out.push(evaluate(lines[k].replace(/\r$/, "")).toString());
process.stdout.write(out.join("\n") + "\n");
