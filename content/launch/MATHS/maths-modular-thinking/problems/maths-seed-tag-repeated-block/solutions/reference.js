const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// block is a string; r and m are BigInt values. Return the tag number mod m (BigInt).
function binNumber(block, r, m) {
  const small = Number(m);
  let first = 0;
  let step = 1 % small;
  for (const ch of block) {
    first = (first * 10 + Number(ch)) % small;
    step = (step * 10) % small;
  }
  let part = BigInt(first);
  let shift = BigInt(step);
  let value = 0n;
  while (r > 0n) {
    if (r & 1n) value = (value * shift + part) % m;
    part = (part * shift + part) % m;
    shift = (shift * shift) % m;
    r >>= 1n;
  }
  return value;
}

console.log(binNumber(data[0], BigInt(data[1]), BigInt(data[2])).toString());
