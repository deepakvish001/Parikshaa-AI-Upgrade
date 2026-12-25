const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const P = 1000000007;

function times(a, b) {
  return (((a * (b >>> 16)) % P) * 65536 + a * (b & 65535)) % P;
}

function inverse(v) {
  let r = 1, e = P - 2;
  v = ((v % P) + P) % P;
  while (e) {
    if (e & 1) r = times(r, v);
    v = times(v, v);
    e >>>= 1;
  }
  return r;
}

// points are [x, y]. Return [a, b, c].
function findRule(points) {
  const n = points.length;
  for (;;) {
    const i = Math.floor(Math.random() * n), j = Math.floor(Math.random() * n), k = Math.floor(Math.random() * n);
    if (i === j || j === k || i === k) continue;
    const [x1, y1] = points[i], [x2, y2] = points[j], [x3, y3] = points[k];
    const s1 = times((y2 - y1 + P) % P, inverse(x2 - x1));
    const s2 = times((y3 - y2 + P) % P, inverse(x3 - x2));
    const a = times((s2 - s1 + P) % P, inverse(x3 - x1));
    const b = (s1 - times(a, (x1 + x2) % P) + P) % P;
    const c = (y1 - times(x1, (b + times(a, x1)) % P) + P) % P;
    let fits = 0;
    for (const [x, y] of points) if ((times((times(a, x) + b) % P, x) + c) % P === y) fits++;
    if (fits >= Math.floor(n / 2) + 2) return [a, b, c];
  }
}

const points = [];
for (let i = 0; i < data[0]; i++) points.push([data[2 * i + 1], data[2 * i + 2]]);
console.log(findRule(points).join(" "));
