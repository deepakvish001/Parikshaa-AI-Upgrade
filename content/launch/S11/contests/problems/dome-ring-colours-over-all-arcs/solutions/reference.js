const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function arcColours(n, c) {
  const places = new Map();
  for (let i = 0; i < n; i++) {
    if (!places.has(c[i])) places.set(c[i], []);
    places.get(c[i]).push(i);
  }
  let total = 0;
  for (const where of places.values()) {
    total += n * n;
    let previous = where[where.length - 1] - n;
    for (const x of where) {
      const gap = x - previous - 1;
      total -= (gap * (gap + 1)) / 2;
      previous = x;
    }
  }
  return total;
}

console.log(String(arcColours(data[0], data.slice(1))));
