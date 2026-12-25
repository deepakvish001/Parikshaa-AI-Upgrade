const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function upto(n) {
  if (n <= 0n) return 0n;
  const SIDE = 161;
  const MID = 80;
  let loose = new BigInt64Array(SIDE * SIDE);
  let value = 0;
  let held = 0;
  const text = String(n);
  for (let i = 0; i < text.length; i++) {
    const b = Number(text[i]);
    const after = new BigInt64Array(SIDE * SIDE);
    const add = (v, h, ways) => {
      after[(v + MID) * SIDE + h + MID] += ways;
    };
    for (let s = 0; s < SIDE * SIDE; s++) {
      if (!loose[s]) continue;
      const v = Math.floor(s / SIDE) - MID;
      const h = (s % SIDE) - MID;
      for (let d = 0; d < 10; d++) add(d - Math.min(v, h), v - d, loose[s]);
    }
    if (i === 0) {
      for (let d = 1; d < b; d++) add(d, -d, 1n);
      value = b;
      held = -b;
    } else {
      const low = Math.min(value, held);
      for (let d = 1; d < 10; d++) add(d, -d, 1n);
      for (let d = 0; d < b; d++) add(d - low, value - d, 1n);
      held = value - b;
      value = b - low;
    }
    loose = after;
  }
  let wins = value > 0 ? 1n : 0n;
  for (let s = 0; s < SIDE * SIDE; s++) if (Math.floor(s / SIDE) - MID > 0) wins += loose[s];
  return wins;
}
// Count tickets l..r on which the first player finishes ahead. l and r are BigInts.
function countStarterWins(l, r) {
  return upto(r) - upto(l - 1n);
}

console.log(String(countStarterWins(BigInt(data[0]), BigInt(data[1]))));
