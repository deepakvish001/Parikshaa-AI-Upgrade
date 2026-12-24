const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestBoat(fee, k) {
  const n = fee.length;
  const big = 1e12;
  const even = new Array(n + 1).fill(big);
  const odd = new Array(n + 1).fill(big);
  even[0] = 0;
  for (let i = 1; i <= n; i++) {
    for (let j = Math.max(0, i - k); j < i; j++) {
      even[i] = Math.min(even[i], odd[j] + fee[i - 1]);
      odd[i] = Math.min(odd[i], even[j] + fee[i - 1]);
    }
  }
  return even[n] >= big ? -1 : even[n];
}

console.log(cheapestBoat(data.slice(2), data[1]));
