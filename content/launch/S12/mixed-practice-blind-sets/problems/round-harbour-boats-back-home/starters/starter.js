const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map((x) => BigInt(x));

function primesOf(x) {
  const found = [];
  let rest = Number(x);
  for (let p = 2; p * p <= rest; p += p === 2 ? 1 : 2) {
    let k = 0;
    while (rest % p === 0) {
      rest /= p;
      k++;
    }
    if (k) found.push([BigInt(p), k]);
  }
  if (rest > 1) found.push([BigInt(rest), 1]);
  return found;
}

// n, a and D are BigInt. Return the number of lamps modulo 1000000007 (a BigInt).
function luckyTotal(n, a, D) {
  // TODO: your code here
  return 0n;
}

// read the input, solve, print
