const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest winning number of strikes for n, or 0.
function smallestStrike(k, m, n) {
  const two = 2 * m <= k;
  const period = two ? k + m + 1 : m;
  const r = n % period;
  if (r === 0 || (two && r === m)) return 0;
  let best = 0;
  for (const t of two ? [0, m] : [0]) {
    const s = (((r - t) % period) + period) % period;
    if (s >= 1 && s <= k && s !== m && s <= n && (best === 0 || s < best)) best = s;
  }
  return best;
}

console.log(data.slice(3, 3 + data[2]).map((n) => smallestStrike(data[0], data[1], n)).join("\n"));
