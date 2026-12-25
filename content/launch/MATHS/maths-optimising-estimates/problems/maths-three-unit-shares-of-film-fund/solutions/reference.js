const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function unitShares(p, q) {
  let count = 0;
  let best = 0;
  const lastX = Math.floor((3 * q - 1) / p);
  for (let x = Math.floor(q / p) + 1; x <= lastX; x++) {
    const n = p * x - q;
    const d = q * x;
    const lastY = Math.floor((2 * d - 1) / n);
    for (let y = Math.max(x + 1, Math.floor(d / n) + 1); y <= lastY; y++) {
      const over = n * y - d;
      if ((d * y) % over === 0) {
        const z = (d * y) / over;
        count++;
        if (best === 0 || z < best) best = z;
      }
    }
  }
  return [count, best];
}

console.log(unitShares(data[0], data[1]).join(" "));
