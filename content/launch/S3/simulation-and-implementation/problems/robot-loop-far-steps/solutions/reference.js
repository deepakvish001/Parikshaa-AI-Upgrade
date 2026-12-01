// Prefix cells px[i], py[i] after the first i letters (small: |value| <= m, so Number is exact),
// and the shift (dx, dy) of 1 full pass. k reaches 10^18, past 2^53, so k, the number of passes
// and every final coordinate are BigInt. Dock: t = j * m + i (up to about 10^17), also BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);
const q = Number(data[1]);
const s = data[2];
const px = new Array(m + 1).fill(0);
const py = new Array(m + 1).fill(0);
for (let i = 0; i < m; i++) {
  const c = s[i];
  px[i + 1] = px[i] + (c === "R" ? 1 : c === "L" ? -1 : 0);
  py[i + 1] = py[i] + (c === "U" ? 1 : c === "D" ? -1 : 0);
}
const dx = BigInt(px[m]);
const dy = BigInt(py[m]);
const M = BigInt(m);
const out = [];
for (let idx = 0; idx < q; idx++) {
  const k = BigInt(data[3 + idx]);
  const loops = k / M;
  const r = Number(k % M);
  out.push(`${loops * dx + BigInt(px[r])} ${loops * dy + BigInt(py[r])}`);
}
const tx = BigInt(data[3 + q]);
const ty = BigInt(data[4 + q]);

function loopsTo(ox, oy) {
  if (dx === 0n && dy === 0n) return ox === 0n && oy === 0n ? 0n : -1n;
  if (dx !== 0n) {
    if (ox % dx !== 0n) return -1n;
    const j = ox / dx;
    return j >= 0n && oy === j * dy ? j : -1n;
  }
  if (ox !== 0n || oy % dy !== 0n) return -1n;
  const j = oy / dy;
  return j >= 0n ? j : -1n;
}

let best = -1n;
for (let i = 0; i < m; i++) {
  const j = loopsTo(tx - BigInt(px[i]), ty - BigInt(py[i]));
  if (j >= 0n) {
    const t = j * M + BigInt(i);
    if (best === -1n || t < best) best = t;
  }
}
out.push(best.toString());
process.stdout.write(out.join("\n") + "\n");
