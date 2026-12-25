const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function boothSpots(n, x, y) {
  let uLo = Infinity;
  let uHi = -Infinity;
  let vLo = Infinity;
  let vHi = -Infinity;
  for (let i = 0; i < n; i++) {
    const u = x[i] + y[i];
    const v = x[i] - y[i];
    uLo = Math.min(uLo, u);
    uHi = Math.max(uHi, u);
    vLo = Math.min(vLo, v);
    vHi = Math.max(vHi, v);
  }
  let d = Math.floor((Math.max(uHi - uLo, vHi - vLo) + 1) / 2);
  while (true) {
    const a = uHi - d;
    const b = uLo + d;
    const p = vHi - d;
    const q = vLo + d;
    const evenU = Math.floor(b / 2) - Math.floor((a - 1) / 2);
    const evenV = Math.floor(q / 2) - Math.floor((p - 1) / 2);
    const ways = evenU * evenV + (b - a + 1 - evenU) * (q - p + 1 - evenV);
    if (ways > 0) return [d, ways];
    d++;
  }
}

const n = data[0];
const x = [];
const y = [];
for (let i = 0; i < n; i++) {
  x.push(data[1 + 2 * i]);
  y.push(data[2 + 2 * i]);
}
console.log(boothSpots(n, x, y).join(" "));
