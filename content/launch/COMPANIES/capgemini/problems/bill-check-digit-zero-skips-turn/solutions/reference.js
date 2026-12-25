const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// x is a BigInt
function checkDigit(x) {
  let total = 0;
  let turn = 0;
  while (x > 0n) {
    const digit = Number(x % 10n);
    x /= 10n;
    if (digit !== 0) {
      const product = digit * ((turn % 3) + 1);
      total += Math.floor(product / 10) + (product % 10);
      turn++;
    }
  }
  return (10 - (total % 10)) % 10;
}

console.log(data.slice(1).map((w) => checkDigit(BigInt(w))).join("\n"));
