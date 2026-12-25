const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function upto(m) {
  if (m < 0n) return 0n;
  return [m, 1n, m + 1n, 0n][Number(m % 4n)];
}
// l and r are BigInt arrays, s holds BigInt shifts. Return the q XOR codes as BigInt.
function luckyCode(q, l, r, s) {
  const codes = [];
  for (let i = 0; i < q; i++) {
    const shift = s[i];
    const count = ((r[i] - l[i]) >> shift) + 1n;
    const first = l[i] >> shift;
    const high = upto(first + count - 1n) ^ upto(first - 1n);
    const low = count % 2n === 1n ? l[i] & ((1n << shift) - 1n) : 0n;
    codes.push((high << shift) | low);
  }
  return codes;
}

const q = Number(data[0]);
const l = [], r = [], s = [];
for (let i = 0; i < q; i++) {
  l.push(BigInt(data[1 + 3 * i]));
  r.push(BigInt(data[2 + 3 * i]));
  s.push(BigInt(data[3 + 3 * i]));
}
console.log(luckyCode(q, l, r, s).join("\n"));
