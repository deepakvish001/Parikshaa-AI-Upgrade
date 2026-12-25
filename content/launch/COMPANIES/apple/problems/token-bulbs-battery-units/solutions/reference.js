const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Battery units (a BigInt) used when the board goes up t times from a.
function bulbUnits(cost, a, t) {
  let total = 0n;
  for (let i = 0; i < cost.length; i++) {
    const size = 2 ** i;
    const flips = Math.floor((a + t) / size) - Math.floor(a / size);
    total += BigInt(flips) * BigInt(cost[i]);
  }
  return total;
}

const [bulbs, q] = data;
const cost = data.slice(2, 2 + bulbs);
const out = [];
for (let i = 0, at = 2 + bulbs; i < q; i++, at += 2) out.push(String(bulbUnits(cost, data[at], data[at + 1])));
console.log(out.join("\n"));
