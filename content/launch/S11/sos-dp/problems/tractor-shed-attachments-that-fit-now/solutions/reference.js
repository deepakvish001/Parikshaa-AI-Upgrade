const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// events is a list of [sign, x]. Return the answers of "?".
function shedQueries(m, events) {
  const half = (m + 1) >> 1, lows = 1 << half, highs = 1 << (m - half);
  const table = [];
  for (let h = 0; h < highs; h++) table.push(new Int32Array(lows));
  const out = [];
  for (const [sign, x] of events) {
    const lo = x & (lows - 1), hi = x >> half;
    if (sign === "?") {
      let total = table[hi][0];
      for (let s = lo; s; s = (s - 1) & lo) total += table[hi][s];
      out.push(total);
    } else {
      const delta = sign === "+" ? 1 : -1;
      for (let h = hi; h < highs; h = (h + 1) | hi) table[h][lo] += delta;
    }
  }
  return out;
}

const events = [];
for (let i = 2; i < data.length; i += 2) events.push([data[i], Number(data[i + 1])]);
console.log(shedQueries(Number(data[1]), events).join("\n"));
