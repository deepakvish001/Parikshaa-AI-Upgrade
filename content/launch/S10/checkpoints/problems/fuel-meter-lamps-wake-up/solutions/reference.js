const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const BEFORE = [0n, 0n, 4n, 5n, 6n, 8n, 9n, 10n, 14n, 14n, 15n];

function upto(n) {
  let total = 0n;
  for (let power = 1n; power <= n; power *= 10n) {
    const moves = n / power;
    total += (moves / 10n) * BEFORE[10] + BEFORE[Number(moves % 10n)];
  }
  return total;
}

// L and R are BigInt values. Return a BigInt.
function lampsLit(L, R) {
  return upto(R) - upto(L);
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  out.push(lampsLit(BigInt(data[2 * i + 1]), BigInt(data[2 * i + 2])).toString());
}
console.log(out.join("\n"));
