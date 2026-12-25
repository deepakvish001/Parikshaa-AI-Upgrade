const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function strongest(n, lift, weight) {
  let best = 0;
  for (let i = 1; i < n; i++) {
    const mine = lift[i] * weight[best];
    const theirs = lift[best] * weight[i];
    if (mine > theirs || (mine === theirs && weight[i] < weight[best])) best = i;
  }
  return best + 1;
}

const n = Number(data[0]);
const lift = data.slice(1, n + 1).map(BigInt);
const weight = data.slice(n + 1, 2 * n + 1).map(BigInt);
console.log(String(strongest(n, lift, weight)));
