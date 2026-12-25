const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestHampers(n, B, price, charm) {
  const MOD = 1000000007;
  const best = new Array(B + 1).fill(0);
  const ways = new Array(B + 1).fill(1);
  for (let i = 0; i < n; i++) {
    for (let money = B; money >= price[i]; money--) {
      const got = best[money - price[i]] + charm[i];
      if (got > best[money]) {
        best[money] = got;
        ways[money] = ways[money - price[i]];
      } else if (got === best[money]) {
        ways[money] = (ways[money] + ways[money - price[i]]) % MOD;
      }
    }
  }
  return [best[B], ways[B]];
}

const n = data[0], B = data[1];
const price = [], charm = [];
for (let i = 0; i < n; i++) {
  price.push(data[2 + 2 * i]);
  charm.push(data[3 + 2 * i]);
}
console.log(bestHampers(n, B, price, charm).join(" "));
