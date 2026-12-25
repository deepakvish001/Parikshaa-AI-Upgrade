const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// L, R, D are BigInt, T is a number. Return (as a BigInt) how many x in [L, R] change the digit sum by T.
function countReadings(L, R, D, T) {
  let gap = -T;
  for (const ch of D.toString()) gap += Number(ch);
  if (gap < 0 || gap % 9 !== 0 || gap / 9 > 19) return 0n;
  const want = gap / 9;
  const add = D.toString().split("").reverse().map(Number);
  const upto = (limit) => {
    const top = limit.toString().split("").reverse().map(Number);
    let dp = new Array((want + 1) * 4).fill(0n);
    dp[0] = 1n;
    for (let pos = 0; pos < 19; pos++) {
      const a = add[pos] || 0, m = top[pos] || 0;
      const nw = new Array((want + 1) * 4).fill(0n);
      for (let state = 0; state < dp.length; state++) {
        const ways = dp[state];
        if (ways === 0n) continue;
        const used = state >> 2, carry = (state >> 1) & 1, over = state & 1;
        for (let digit = 0; digit < 10; digit++) {
          const out = digit + a + carry >= 10 ? 1 : 0;
          if (used + out > want) continue;
          const bigger = digit === m ? over : digit > m ? 1 : 0;
          nw[(used + out) * 4 + out * 2 + bigger] += ways;
        }
      }
      dp = nw;
    }
    return dp[want * 4] + dp[want * 4 + 2];
  };
  return upto(R) - upto(L - 1n);
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  const [L, R, D] = data.slice(1 + 4 * i, 4 + 4 * i).map((v) => BigInt(v));
  out.push(String(countReadings(L, R, D, Number(data[4 + 4 * i]))));
}
console.log(out.join("\n"));
