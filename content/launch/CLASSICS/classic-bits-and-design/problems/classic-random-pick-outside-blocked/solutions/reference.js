const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// blocked has the resting numbers; rs has the random numbers, each below n - blocked.length.
function pickFree(n, blocked, rs) {
  const k = n - blocked.length;
  const resting = new Set(blocked);
  const standIn = new Map();
  let up = k;
  for (const low of blocked.filter((b) => b < k).sort((a, b) => a - b)) {
    while (resting.has(up)) up++;
    standIn.set(low, up++);
  }
  return rs.map((r) => (standIn.has(r) ? standIn.get(r) : r));
}

const [n, m] = data;
console.log(pickFree(n, data.slice(3, 3 + m), data.slice(3 + m)).join(" "));
