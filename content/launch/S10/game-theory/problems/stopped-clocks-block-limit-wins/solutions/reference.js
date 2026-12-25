const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// ranges: [l, r] as BigInt. big is M (BigInt). Return the number of good limits as a BigInt.
function countLimits(m, big, ranges) {
  let gray = 0n;
  let plain = 0n;
  for (const [l, r] of ranges) {
    const a = l - 1n;
    gray ^= r ^ (r >> 1n) ^ a ^ (a >> 1n);
    plain ^= r ^ a;
  }
  let count = 0n;
  for (let power = 1n; power <= big; power *= 2n) {
    const value = (gray & (power - 1n)) | (plain & power);
    if (value === 0n) {
      const last = 2n * power - 1n < big ? 2n * power - 1n : big;
      count += last - power + 1n;
    }
  }
  return count;
}

const m = Number(data[0]);
const ranges = [];
for (let i = 0; i < m; i++) ranges.push([BigInt(data[2 + 2 * i]), BigInt(data[3 + 2 * i])]);
console.log(String(countLimits(m, BigInt(data[1]), ranges)));
