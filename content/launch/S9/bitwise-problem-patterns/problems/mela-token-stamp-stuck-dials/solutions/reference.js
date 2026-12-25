const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// p is the dial string, x holds BigInt values. Return the q answers as BigInt, -1n when there is none.
function firstTokens(p, q, x) {
  const size = p.length;
  let one = 0n, open = 0n;
  for (const c of p) {
    one = one * 2n + (c === "1" ? 1n : 0n);
    open = open * 2n + (c === "?" ? 1n : 0n);
  }
  const big = Array.from({ length: size + 1 }, (_, i) => BigInt(i));
  return x.map((v) => {
    const bad = (v ^ one) & ~open;
    if (bad === 0n && v >> big[size] === 0n) return v;
    for (let b = 0; b < size; b++) {
      if ((v >> big[b]) & 1n) continue;
      if (((open | one) >> big[b]) & 1n && bad >> big[b + 1] === 0n) {
        return ((v >> big[b + 1]) << big[b + 1]) | (1n << big[b]) | (one & ((1n << big[b]) - 1n));
      }
    }
    return -1n;
  });
}

const q = Number(data[1]);
const x = data.slice(2).map((t) => BigInt(t));
console.log(firstTokens(data[0], q, x).join("\n"));
