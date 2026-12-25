const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// all four arguments are BigInt except e
function countSizes(n, K, p, e) {
  const top = [];
  const cap = [];
  for (let x = n, y = K; x > 0n; x /= p, y /= p) {
    top.push(x % p);
    cap.push(y % p);
  }
  if (e >= top.length) return 0n;
  const fresh = () => Array.from({ length: 6 }, () => new Array(e + 1).fill(0n));
  let ways = fresh();
  ways[1][0] = 1n;
  for (let i = 0; i < top.length; i++) {
    const a = top[i];
    const h = cap[i];
    const after = fresh();
    for (let borrow = 0; borrow < 2; borrow++) {
      for (let side = 0; side < 3; side++) {
        const row = ways[borrow * 3 + side];
        for (let out = 0; out < 2; out++) {
          const low = out ? a - BigInt(borrow) + 1n : 0n;
          const high = out ? p - 1n : a - BigInt(borrow);
          if (low > high) continue;
          const under = (high < h - 1n ? high : h - 1n) - low + 1n;
          const over = high - (low > h + 1n ? low : h + 1n) + 1n;
          const choices = [under > 0n ? under : 0n, 0n, over > 0n ? over : 0n];
          if (low <= h && h <= high) choices[side] += 1n;
          for (let next = 0; next < 3; next++) {
            if (choices[next] === 0n) continue;
            const target = after[out * 3 + next];
            for (let c = 0; c <= e; c++) {
              if (row[c] !== 0n) target[Math.min(e, c + out)] += row[c] * choices[next];
            }
          }
        }
      }
    }
    ways = after;
  }
  return ways[0][e] + ways[1][e];
}

const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  const at = 1 + 4 * i;
  out.push(String(countSizes(BigInt(data[at]), BigInt(data[at + 1]), BigInt(data[at + 2]), Number(data[at + 3]))));
}
console.log(out.join("\n"));
