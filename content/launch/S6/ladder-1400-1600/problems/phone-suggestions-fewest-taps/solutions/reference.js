const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the fewest taps for each friend, in input order.
function fewestTaps(n, names, calls) {
  const order = names.map((_, i) => i).sort((x, y) => calls[y] - calls[x] || (names[x] < names[y] ? -1 : 1));
  const seen = new Map();
  const taps = new Array(n);
  for (const i of order) {
    let best = names[i].length + 1;
    for (let length = 1; length <= names[i].length; length++) {
      const start = names[i].slice(0, length);
      const place = (seen.get(start) || 0) + 1;
      seen.set(start, place);
      if (place <= 3) best = Math.min(best, length + place);
    }
    taps[i] = best;
  }
  return taps;
}

const n = Number(data[0]);
const names = [];
const calls = [];
for (let i = 0; i < n; i++) {
  names.push(data[1 + 2 * i]);
  calls.push(Number(data[2 + 2 * i]));
}
console.log(fewestTaps(n, names, calls).join(" "));
