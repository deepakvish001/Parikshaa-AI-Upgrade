const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function priceOf(cost, value) {
  let total = 0;
  while (value > 0n) { total += cost[Number(value % 10n)]; value /= 10n; }
  return total;
}

function upTo(cost, limit, k) {
  let dp = [0, 1, 2, 3].map(() => new Array(343).fill(0n));
  dp[1][171] = 1n;
  let found = 0n;
  while (limit > 0n) {
    const top = Number(limit % 10n), add = Number(k % 10n);
    limit /= 10n;
    k /= 10n;
    const after = [0, 1, 2, 3].map(() => new Array(343).fill(0n));
    for (let state = 0; state < 4; state++) {
      const carry = state >> 1, fits = state & 1;
      for (let digit = 0; digit < 10; digit++) {
        const total = digit + add + carry;
        const over = total >= 10 ? 1 : 0;
        const still = digit < top || (digit === top && fits === 1) ? 1 : 0;
        const delta = cost[total - 10 * over] - cost[digit];
        const endsHere = digit > 0 && (limit > 0n || still === 1);
        const tail = endsHere ? priceOf(cost, k + BigInt(over)) : 0;
        for (let diff = 0; diff < 343; diff++) {
          const ways = dp[state][diff];
          if (ways === 0n) continue;
          after[over * 2 + still][diff + delta] += ways;
          if (endsHere && diff + delta + tail < 171) found += ways;
        }
      }
    }
    dp = after;
  }
  return found;
}

// cost[d] is the price of digit d; lo, hi, k are BigInt. Return a BigInt count.
function cheaperBoats(cost, lo, hi, k) {
  return upTo(cost, hi, k) - upTo(cost, lo - 1n, k);
}

const cost = data.slice(0, 10).map(Number);
console.log(cheaperBoats(cost, BigInt(data[10]), BigInt(data[11]), BigInt(data[12])).toString());
