const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// a, B and p are BigInt, e is a number. Return a BigInt.
function minSecond(a, B, p, e) {
  let step = p ** BigInt(e);
  for (let m = a; m % p === 0n; m /= p) step *= p;
  const upper = B + step;
  const limit = upper > a ? upper : a;
  let best = new Array(6 * (e + 1)).fill(null);
  best[1] = 0n;
  for (let place = 1n; place <= limit; place *= p) {
    const x = (a / place) % p, y = (B / place) % p;
    const found = new Array(best.length).fill(null);
    for (let s = 0; s < best.length; s++) {
      const low = best[s];
      if (low === null) continue;
      const side = s % 3, group = Math.floor(s / 3);
      const count = group % (e + 1), carry = BigInt(Math.floor(group / (e + 1)));
      const need = p - x - carry > 0n ? p - x - carry : 0n;
      for (const d of [0n, need, y]) {
        if (d >= p) continue;
        const value = low + d * place;
        if (value > upper) continue;
        const out = x + d + carry >= p ? 1 : 0;
        const newSide = d === y ? side : d > y ? 2 : 0;
        const key = (out * (e + 1) + Math.min(e, count + out)) * 3 + newSide;
        if (found[key] === null || value < found[key]) found[key] = value;
      }
    }
    best = found;
  }
  let answer = null;
  for (let carry = 0; carry < 2; carry++) {
    for (let side = 1; side < 3; side++) {
      const v = best[(carry * (e + 1) + e) * 3 + side];
      if (v !== null && (answer === null || v < answer)) answer = v;
    }
  }
  return answer;
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  const [a, B, p, e] = data.slice(4 * i + 1, 4 * i + 5);
  out.push(String(minSecond(BigInt(a), BigInt(B), BigInt(p), Number(e))));
}
console.log(out.join("\n"));
