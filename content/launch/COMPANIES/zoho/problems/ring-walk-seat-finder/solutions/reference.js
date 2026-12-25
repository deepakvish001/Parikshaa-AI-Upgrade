const data = require("fs").readFileSync(0, "utf8").trim().split(/\s+/);

// R, C and k are BigInt. Return [row, column] of ticket k, counted from 1.
function findSeat(R, C, k) {
  let low = 0n;
  let high = ((R < C ? R : C) - 1n) / 2n;
  while (low < high) {
    const mid = (low + high + 1n) / 2n;
    if (R * C - (R - 2n * mid) * (C - 2n * mid) < k) low = mid;
    else high = mid - 1n;
  }
  const d = low;
  let h = R - 2n * d;
  let w = C - 2n * d;
  const t = k - (R * C - h * w) - 1n;
  if (h === 1n) return [d + 1n, d + t + 1n];
  if (w === 1n) return [d + t + 1n, d + 1n];
  const turned = d % 2n === 1n;
  if (turned) [h, w] = [w, h];
  let r, c;
  if (t < w) [r, c] = [0n, t];
  else if (t < w + h - 1n) [r, c] = [t - w + 1n, w - 1n];
  else if (t < 2n * w + h - 2n) [r, c] = [h - 1n, 2n * w + h - 3n - t];
  else [r, c] = [2n * w + 2n * h - 4n - t, 0n];
  if (turned) [r, c] = [c, r];
  return [d + r + 1n, d + c + 1n];
}

const R = BigInt(data[0]);
const C = BigInt(data[1]);
const out = [];
for (let i = 3; i < data.length; i++) out.push(findSeat(R, C, BigInt(data[i])).join(" "));
console.log(out.join("\n"));
