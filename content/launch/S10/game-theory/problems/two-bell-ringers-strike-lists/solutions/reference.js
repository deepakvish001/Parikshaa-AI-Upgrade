const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [asha, bala, first, second] for s = 1..n.
function ringOutcomes(n, a, b) {
  const winA = new Uint8Array(n + 1);
  const winB = new Uint8Array(n + 1);
  const out = [0, 0, 0, 0];
  for (let s = 1; s <= n; s++) {
    for (const x of a) if (x <= s && !winB[s - x]) winA[s] = 1;
    for (const x of b) if (x <= s && !winA[s - x]) winB[s] = 1;
    out[winA[s] ? (winB[s] ? 2 : 0) : winB[s] ? 1 : 3]++;
  }
  return out;
}

const p = data[1];
console.log(ringOutcomes(data[0], data.slice(2, 2 + p), data.slice(3 + p)).join(" "));
