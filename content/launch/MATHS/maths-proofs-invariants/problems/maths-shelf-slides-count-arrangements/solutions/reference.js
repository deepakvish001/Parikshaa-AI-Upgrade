const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the number of reachable shelves modulo 1000000007.
function countShelves(k, shelf) {
  const mod = 1000000007;
  const mul = (a, b) => (((a * (b >>> 16)) % mod) * 65536 + a * (b & 65535)) % mod;
  let zeros = 0;
  let packs = 0;
  let run = 0;
  for (const ch of shelf + "0") {
    if (ch === "1") {
      run++;
    } else {
      packs += Math.floor(run / k);
      zeros++;
      run = 0;
    }
  }
  zeros--;
  const top = packs + zeros;
  const fact = new Array(top + 1).fill(1);
  for (let i = 1; i <= top; i++) fact[i] = mul(fact[i - 1], i);
  let base = mul(fact[zeros], fact[packs]);
  let inverse = 1;
  for (let e = mod - 2; e > 0; e = Math.floor(e / 2)) {
    if (e % 2) inverse = mul(inverse, base);
    base = mul(base, base);
  }
  return mul(fact[top], inverse);
}

console.log(countShelves(Number(data[1]), data[2]));
