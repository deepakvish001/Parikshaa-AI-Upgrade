const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// n scouts in a circle, a is the card. Return how many scouts ever hold the baton.
function holders(n, a) {
  let total = 0;
  for (const x of a) total = (total + x) % n;
  let g = n;
  let rest = total;
  while (rest !== 0) [g, rest] = [rest, g % rest];
  const seen = new Set();
  let at = 0;
  for (const x of a) {
    seen.add(at % g);
    at = (at + x) % n;
  }
  return seen.size * (n / g);
}

console.log(String(holders(data[0], data.slice(2))));
