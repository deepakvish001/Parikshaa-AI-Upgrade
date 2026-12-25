const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestGlows(n, pipes, tours) {
  const total = 2 * n + 2;
  const near = Array.from({ length: total }, () => []);
  for (const [u, v, w] of pipes) {
    near[2 * u].push([2 * v + 1, w]);
    near[2 * v + 1].push([2 * u, w]);
    near[2 * u + 1].push([2 * v, w]);
    near[2 * v].push([2 * u + 1, w]);
  }
  const part = new Int32Array(total).fill(-1);
  const value = new Int32Array(total);
  const bases = [];
  for (let start = 2; start < total; start++) {
    if (part[start] >= 0) continue;
    const number = bases.length;
    const basis = new Int32Array(30);
    part[start] = number;
    const stack = [start];
    while (stack.length) {
      const x = stack.pop();
      for (const [y, w] of near[x]) {
        if (part[y] < 0) {
          part[y] = number;
          value[y] = value[x] ^ w;
          stack.push(y);
        } else {
          let loop = value[x] ^ value[y] ^ w;
          for (let bit = 29; bit >= 0 && loop; bit--) {
            if (!((loop >> bit) & 1)) continue;
            if (!basis[bit]) {
              basis[bit] = loop;
              break;
            }
            loop ^= basis[bit];
          }
        }
      }
    }
    bases.push(basis);
  }
  return tours.map(([a, b, p]) => {
    const s = 2 * a;
    const t = 2 * b + p;
    if (part[s] !== part[t]) return -1;
    let best = value[s] ^ value[t];
    for (let bit = 29; bit >= 0; bit--) best = Math.max(best, best ^ bases[part[s]][bit]);
    return best;
  });
}

const [n, m] = data;
const pipes = [];
const tours = [];
for (let i = 3; i < 3 + 3 * m; i += 3) pipes.push([data[i], data[i + 1], data[i + 2]]);
for (let i = 3 + 3 * m; i + 2 < data.length; i += 3) tours.push([data[i], data[i + 1], data[i + 2]]);
console.log(bestGlows(n, pipes, tours).join("\n"));
