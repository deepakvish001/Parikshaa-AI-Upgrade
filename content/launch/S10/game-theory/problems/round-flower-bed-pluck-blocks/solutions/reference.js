const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// ring has '.' and '#'. Return the number of winning (first pot, length) moves.
function countWinningMoves(ring, sizes) {
  const n = ring.length;
  const g = new Int32Array(n + 1);
  const seen = new Uint8Array(4096);
  for (let length = 1; length <= n; length++) {
    seen.fill(0);
    for (const s of sizes) for (let i = 0; i + s <= length; i++) seen[g[i] ^ g[length - s - i]] = 1;
    let value = 0;
    while (seen[value]) value++;
    g[length] = value;
  }
  const cut = ring.indexOf("#");
  if (cut < 0) return n * sizes.filter((s) => g[n - s] === 0).length;
  const runs = (ring.slice(cut) + ring.slice(0, cut)).split("#").filter(Boolean).map((part) => part.length);
  let total = 0;
  for (const length of runs) total ^= g[length];
  let cnt = 0;
  for (const length of runs) {
    const rest = total ^ g[length];
    for (const s of sizes) for (let i = 0; i + s <= length; i++) if ((g[i] ^ g[length - s - i]) === rest) cnt++;
  }
  return cnt;
}

const t = Number(data[1]);
console.log(countWinningMoves(data[2 + t], data.slice(2, 2 + t).map(Number)));
