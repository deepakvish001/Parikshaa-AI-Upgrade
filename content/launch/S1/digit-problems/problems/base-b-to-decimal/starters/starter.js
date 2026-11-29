const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const b = BigInt(data[0]);
let x = BigInt(data[1]);   // the base b and the number x (its digits are the digits written in base b) are already read (BigInt: x can have 18 digits)

// yahan likho: turn x into base 10: take digits from the right with % 10, add digit * place, and multiply place by b each round; print the value (use 0n, 1n, 10n with BigInt)
