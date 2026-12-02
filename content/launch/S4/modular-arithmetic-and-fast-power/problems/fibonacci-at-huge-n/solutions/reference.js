const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

// x * y mod MOD for x, y < MOD, without passing 2^53: split y into 15-bit halves.
function mulMod(x, y) {
  return ((x * (y >>> 15)) % MOD * 32768 + x * (y & 32767)) % MOD;
}

// 2 x 2 matrices as [a00, a01, a10, a11], every entry below MOD.
function mul(x, y) {
  return [
    (mulMod(x[0], y[0]) + mulMod(x[1], y[2])) % MOD,
    (mulMod(x[0], y[1]) + mulMod(x[1], y[3])) % MOD,
    (mulMod(x[2], y[0]) + mulMod(x[3], y[2])) % MOD,
    (mulMod(x[2], y[1]) + mulMod(x[3], y[3])) % MOD,
  ];
}

// n can be up to 10^18, above 2^53, so its bits are read from a BigInt.
function fib(nText) {
  const bits = BigInt(nText).toString(2);
  let r = [1, 0, 0, 1];
  let b = [1, 1, 1, 0];
  if (bits === "0") return 0;
  for (let i = bits.length - 1; i >= 0; i--) {   // lowest bit first
    if (bits[i] === "1") r = mul(r, b);
    b = mul(b, b);
  }
  return r[1];
}

const q = Number(tokens[0]);
const out = [];
for (let k = 0; k < q; k++) out.push(fib(tokens[1 + k]));
process.stdout.write(out.join("\n") + "\n");
