const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// trays holds bit masks of elephants. Return the fewest tests in the worst case, or -1.
function fewestTests(n, trays, kits) {
  const NEVER = 99;
  const full = (1 << n) - 1;
  let prev = new Int32Array(full + 1);
  const cur = new Int32Array(full + 1);
  for (let s = 1; s <= full; s++) if (s & (s - 1)) prev[s] = NEVER;
  for (let k = 0; k < kits; k++) {
    for (let s = 1; s <= full; s++) {
      if (!(s & (s - 1))) continue;
      let best = NEVER;
      for (const t of trays) {
        const a = s & t;
        if (a && a !== s) best = Math.min(best, 1 + Math.max(prev[a], cur[s ^ a]));
      }
      cur[s] = best;
    }
    prev = cur.slice();
  }
  return prev[full] >= NEVER ? -1 : prev[full];
}

const n = Number(data[0]), m = Number(data[1]), kits = Number(data[2]);
const trays = data.slice(3, 3 + m).map((row) => parseInt([...row].reverse().join(""), 2));
console.log(fewestTests(n, trays, kits));
