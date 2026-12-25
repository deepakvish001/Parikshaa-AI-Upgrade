const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// count x in [0n, limit] whose addition with k has exactly c carries (BigInt)
function upto(limit, k, c) {
  if (limit < 0n) return 0n;
  let ways = new Array(128).fill(0n);
  ways[0] = 1n;
  for (let a = limit, b = k; a > 0n || b > 0n; a /= 10n, b /= 10n) {
    const top = Number(a % 10n);
    const add = Number(b % 10n);
    const next = new Array(128).fill(0n);
    for (let state = 0; state < 128; state++) {
      const w = ways[state];
      if (w === 0n) continue;
      const carry = state >> 6;
      const used = (state >> 1) & 31;
      const big = state & 1;
      for (let d = 0; d < 10; d++) {
        const out = d + add + carry >= 10 ? 1 : 0;
        const now = d === top ? big : d > top ? 1 : 0;
        const to = out * 64 + (used + out) * 2 + now;
        next[to] += w;
      }
    }
    ways = next;
  }
  return ways[c * 2] + ways[64 + c * 2];
}

function countReadings(low, high, k, c) {
  return upto(high, k, c) - upto(low - 1n, k, c);
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  const at = 1 + 4 * i;
  out.push(countReadings(BigInt(data[at]), BigInt(data[at + 1]), BigInt(data[at + 2]), Number(data[at + 3])).toString());
}
console.log(out.join("\n"));
