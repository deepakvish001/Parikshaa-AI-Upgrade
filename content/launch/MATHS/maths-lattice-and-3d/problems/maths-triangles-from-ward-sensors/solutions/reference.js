const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// points[i] = [x, y]. Return the number of triples with positive area.
function countTriangles(points) {
  const weight = new Map();
  for (const [x, y] of points) {
    const key = (x + 10000) * 20001 + (y + 10000);
    weight.set(key, (weight.get(key) || 0) + 1);
  }
  const keys = [...weight.keys()].sort((a, b) => a - b);
  const xs = keys.map((k) => Math.floor(k / 20001));
  const ys = keys.map((k) => k % 20001);
  const ws = keys.map((k) => weight.get(k));
  const n = points.length;
  let bad = 0;
  let later = n;
  for (let i = 0; i < keys.length; i++) {
    const w = ws[i];
    later -= w;
    bad += (w * (w - 1) * (w - 2)) / 6 + ((w * (w - 1)) / 2) * later;
    const same = new Map();
    for (let j = i + 1; j < keys.length; j++) {
      const dx = xs[j] - xs[i];
      const dy = ys[j] - ys[i];
      let a = dx;
      let b = Math.abs(dy);
      while (b) {
        const r = a % b;
        a = b;
        b = r;
      }
      const key = (dx / a) * 100003 + dy / a;
      const before = same.get(key) || 0;
      const u = ws[j];
      bad += w * (before * u + (u * (u - 1)) / 2);
      same.set(key, before + u);
    }
  }
  return (n * (n - 1) * (n - 2)) / 6 - bad;
}

const points = [];
for (let i = 0; i < data[0]; i++) points.push([data[1 + 2 * i], data[2 + 2 * i]]);
console.log(String(countTriangles(points)));
