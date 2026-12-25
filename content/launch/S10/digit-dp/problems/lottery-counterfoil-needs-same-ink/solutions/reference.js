const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// n is a BigInt. Return (as a BigInt) how many x in 1..n use the same ink as k * x.
function countSameInk(n, k, w) {
  const s = n.toString();
  const size = s.length;
  const shift = 200, width = 401;
  let states = new Array(k * 2 * width).fill(0n);
  states[shift] = 1n;
  let total = 0n;
  for (let i = 0; i < size; i++) {
    const a = Number(s[size - 1 - i]);
    const following = new Array(k * 2 * width).fill(0n);
    for (let carry = 0; carry < k; carry++) {
      for (let over = 0; over < 2; over++) {
        const base = (carry * 2 + over) * width;
        const used = [];
        for (let x = 0; x < width; x++) if (states[base + x] !== 0n) used.push(x);
        if (used.length === 0) continue;
        for (let d = 0; d < 10; d++) {
          const value = k * d + carry;
          const delta = w[value % 10] - w[d];
          const up = Math.floor(value / 10);
          const greater = d === a ? over : d > a ? 1 : 0;
          if (d > 0 && (i + 1 < size || !greater)) {
            let extra = delta;
            for (let rest = up; rest > 0; rest = Math.floor(rest / 10)) extra += w[rest % 10];
            if (Math.abs(extra) <= shift) total += states[base + shift - extra];
          }
          if (i + 1 < size) {
            const to = (up * 2 + greater) * width + delta;
            for (const x of used) following[to + x] += states[base + x];
          }
        }
      }
    }
    states = following;
  }
  return total;
}

console.log(countSameInk(BigInt(data[0]), Number(data[1]), data.slice(2, 12).map(Number)).toString());
