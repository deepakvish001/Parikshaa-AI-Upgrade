function minInkCost(n, k, a, w) {
  const stored = new Array(k + 1).fill(Infinity);
  stored[0] = 0;
  let offset = 0, cheapest = 0, last = 0;
  for (const colour of a) {
    if (colour === last) continue;
    const price = w[colour - 1];
    const keep = stored[colour] + offset;
    offset += price;
    stored[colour] = Infinity;
    const value = Math.min(keep, cheapest + price);
    stored[last] = value - offset;
    cheapest = value;
    last = colour;
  }
  return cheapest;
}

function main() {
  const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
  const [n, k] = data;
  console.log(String(minInkCost(n, k, data.slice(2, 2 + n), data.slice(2 + n))));
}

main();
