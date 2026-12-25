const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// lo, hi and k are BigInt, m is a number. Return the count as a BigInt.
function luckyPairs(lo, hi, k, m) {
  const addSum = [...k.toString()].reduce((s, ch) => s + Number(ch), 0);
  const upto = (n) => {
    const positions = Math.max(n.toString().length, k.toString().length);
    const size = 2 * 21 * m * 2;
    const id = (carry, carries, s, above) => ((carry * 21 + carries) * m + s) * 2 + above;
    let ways = new Array(size).fill(0n);
    ways[0] = 1n;
    let bound = n;
    let add = k;
    for (let p = 0; p < positions; p++) {
      const top = Number(bound % 10n);
      const a = Number(add % 10n);
      bound /= 10n;
      add /= 10n;
      const nxt = new Array(size).fill(0n);
      for (let carry = 0; carry < 2; carry++)
        for (let carries = 0; carries <= p; carries++)
          for (let s = 0; s < m; s++)
            for (let above = 0; above < 2; above++) {
              const w = ways[id(carry, carries, s, above)];
              if (w === 0n) continue;
              for (let d = 0; d < 10; d++) {
                const c = d + a + carry >= 10 ? 1 : 0;
                const over = d > top || (d === top && above === 1) ? 1 : 0;
                nxt[id(c, carries + c, (s + d) % m, over)] += w;
              }
            }
      ways = nxt;
    }
    let total = 0n;
    for (let carry = 0; carry < 2; carry++)
      for (let carries = 0; carries <= positions; carries++)
        if ((((addSum - 9 * carries) % m) + m) % m === 0) total += ways[id(carry, carries, 0, 0)];
    return total;
  };
  return upto(hi) - upto(lo - 1n);
}

console.log(String(luckyPairs(BigInt(data[0]), BigInt(data[1]), BigInt(data[2]), Number(data[3]))));
