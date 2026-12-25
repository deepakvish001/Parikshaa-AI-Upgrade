const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(BigInt);

// r, c and k are BigInt. Return a BigInt.
function samePairs(r, c, k) {
  let pairs = 0n;
  if (k === 1n) pairs += r * (c - 1n);
  if (c % k === 0n) pairs += c * (r - 1n);
  return pairs;
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) out.push(samePairs(data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]));
console.log(out.join("\n"));
