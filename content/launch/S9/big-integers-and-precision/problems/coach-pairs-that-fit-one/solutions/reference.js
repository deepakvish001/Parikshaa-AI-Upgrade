const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// a[i] and b[i] are BigInt. Return the number of pairs that add up to at most 1.
function countPairs(a, b) {
  const coach = a.map((p, i) => ({ p, q: b[i], key: (p << 130n) / b[i] }));
  coach.sort((x, y) => (x.key < y.key ? -1 : x.key > y.key ? 1 : 0));
  let low = 0;
  let high = coach.length - 1;
  let total = 0;
  while (low < high) {
    const x = coach[low];
    const y = coach[high];
    if (x.p * y.q <= (y.q - y.p) * x.q) {
      total += high - low;
      low++;
    } else {
      high--;
    }
  }
  return total;
}

const n = Number(data[0]);
const a = [];
const b = [];
for (let i = 0; i < n; i++) {
  a.push(BigInt(data[2 * i + 1]));
  b.push(BigInt(data[2 * i + 2]));
}
console.log(String(countPairs(a, b)));
