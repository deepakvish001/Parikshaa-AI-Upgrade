const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a, b, c are the flavour numbers of the three trays. Return the total modulo 1000000007.
function flavourTotal(n, a, b, c) {
  const MOD = 1000000007n;
  let total = 0n;
  for (let bit = 0; bit < 30; bit++) {
    let noA = 0, noB = 0, hasC = 0;
    for (let i = 0; i < n; i++) {
      noA += 1 - ((a[i] >> bit) & 1);
      noB += 1 - ((b[i] >> bit) & 1);
      hasC += (c[i] >> bit) & 1;
    }
    const boxes = BigInt(n * n - noA * noB) * BigInt(hasC);
    total = (total + boxes * (1n << BigInt(bit))) % MOD;
  }
  return total.toString();
}

const n = data[0];
console.log(flavourTotal(n, data.slice(1, n + 1), data.slice(n + 1, 2 * n + 1), data.slice(2 * n + 1)));
