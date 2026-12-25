const data = require("fs").readFileSync(0, "utf8").trim().split(/\s+/);

// k is a BigInt. Return the number on token k as a string.
function kthToken(keys, k) {
  const d = BigInt(keys.length);
  const shift = keys[0] === "0" ? 0n : 1n;
  const out = [];
  while (k > 0n) {
    k -= shift;
    out.push(keys[Number(k % d)]);
    k /= d;
  }
  return out.reverse().join("");
}

console.log(kthToken(data[0], BigInt(data[1])));
