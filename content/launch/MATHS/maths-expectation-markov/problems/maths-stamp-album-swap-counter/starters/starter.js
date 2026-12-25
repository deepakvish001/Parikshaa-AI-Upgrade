const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;

function times(x, y) {
  return (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
}

// n designs, d spares buy one swap, h designs and r spares held now. Return the answer mod 998244353.
function expectedPackets(n, d, h, r) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
