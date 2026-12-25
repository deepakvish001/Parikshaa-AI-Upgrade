const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// harbours holds [x, y, f, own]. Return the area that goes to our harbours.
function coopArea(W, H, harbours) {
  let total = 0;
  harbours.forEach(([x, y, f, own], i) => {
    if (!own) return;
    let shape = [[0, 0], [W, 0], [W, H], [0, H]];
    for (let j = 0; j < harbours.length && shape.length; j++) {
      if (j === i) continue;
      const [u, v, g] = harbours[j];
      const a = 2 * (u - x);
      const b = 2 * (v - y);
      const c = u * u + v * v + g - x * x - y * y - f;
      const kept = [];
      for (let k = 0; k < shape.length; k++) {
        const p = shape[k];
        const r = shape[(k + 1) % shape.length];
        const s = a * p[0] + b * p[1] - c;
        const t = a * r[0] + b * r[1] - c;
        if (s <= 0) kept.push(p);
        if (s * t < 0) {
          const z = s / (s - t);
          kept.push([p[0] + (r[0] - p[0]) * z, p[1] + (r[1] - p[1]) * z]);
        }
      }
      shape = kept;
    }
    let area = 0;
    for (let k = 0; k < shape.length; k++) {
      const p = shape[k];
      const r = shape[(k + 1) % shape.length];
      area += p[0] * r[1] - r[0] * p[1];
    }
    total += Math.abs(area) / 2;
  });
  return total;
}

const [W, H, n] = data;
const harbours = [];
for (let i = 0; i < n; i++) harbours.push(data.slice(3 + 4 * i, 7 + 4 * i));
console.log(coopArea(W, H, harbours).toFixed(9));
