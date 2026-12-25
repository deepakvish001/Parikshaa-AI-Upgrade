const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function rootOf(up, x) {
  while (up[x] !== x) {
    up[x] = up[up[x]];
    x = up[x];
  }
  return x;
}

function cheapestNetwork(n, offers) {
  const group = new Int32Array(n + 1).map((_, i) => i);
  const skip = new Int32Array(n + 1).map((_, i) => i);
  offers.sort((p, r) => p[4] - r[4]);
  let total = 0, parts = n;
  for (const [a, b, c, d, w] of offers) {
    for (const [left, right] of [[a, b], [c, d]]) {
      for (let i = rootOf(skip, left); i < right; i = rootOf(skip, i + 1)) {
        const x = rootOf(group, i), y = rootOf(group, i + 1);
        if (x !== y) {
          group[x] = y;
          total += w;
          parts--;
        }
        skip[i] = i + 1;
      }
    }
    const x = rootOf(group, a), y = rootOf(group, c);
    if (x !== y) {
      group[x] = y;
      total += w;
      parts--;
    }
  }
  return parts === 1 ? total : -1;
}

const offers = [];
for (let i = 0; i < data[1]; i++) offers.push(data.slice(2 + 5 * i, 7 + 5 * i));
console.log(String(cheapestNetwork(data[0], offers)));
