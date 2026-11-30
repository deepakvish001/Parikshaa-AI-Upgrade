const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A cost can reach 10^18, beyond the exact range of a JavaScript number, so we use BigInt.
// need / days rounded UP, with whole numbers only.
function timesNeeded(need, days) {
  return (need + days - 1n) / days;
}

function cheapest(prices, days, budget, need) {
  let best = -1n;
  for (let p = 0; p < prices.length; p++) {
    const cost = timesNeeded(need, days[p]) * prices[p];
    if (cost <= budget && (best === -1n || cost < best)) best = cost;
  }
  return best;
}

const k = Number(data[0]), t = Number(data[1]);
const prices = [], days = [];
for (let p = 0; p < k; p++) {
  prices.push(BigInt(data[2 + 2 * p]));
  days.push(BigInt(data[3 + 2 * p]));
}
let pos = 2 + 2 * k;
const out = [];
for (let q = 0; q < t; q++) {
  const budget = BigInt(data[pos]), need = BigInt(data[pos + 1]);
  pos += 2;
  const best = cheapest(prices, days, budget, need);
  out.push(best === -1n ? "NONE" : String(best));
}
process.stdout.write(out.join("\n") + "\n");
