const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [H, mark].
function steadyFloor(a, m) {
  const chain = [m];
  while (chain[chain.length - 1] > 1) {
    let rest = chain[chain.length - 1];
    let phi = rest;
    for (let p = 2; p * p <= rest; p++) {
      if (rest % p !== 0) continue;
      while (rest % p === 0) rest /= p;
      phi -= phi / p;
    }
    if (rest > 1) phi -= phi / rest;
    chain.push(phi);
  }
  const size = chain.length;
  let row = new Array(size).fill(1);
  const marks = [];
  for (let floor = 0; floor < 40; floor++) {
    const fresh = new Array(size).fill(1);
    for (let i = 0; i + 1 < size; i++) {
      const mod = chain[i];
      const cut = (v) => (v < mod ? v : (v % mod) + mod);
      let e = row[i + 1];
      let value = cut(1);
      let base = cut(a);
      while (e > 0) {
        if (e % 2 === 1) value = cut(value * base);
        e = Math.floor(e / 2);
        if (e > 0) base = cut(base * base);
      }
      fresh[i] = value;
    }
    row = fresh;
    marks.push(row[0] % m);
  }
  let h = 40;
  while (h > 1 && marks[h - 2] === marks[39]) h--;
  return [h, marks[39]];
}

for (let t = 0; t < data[0]; t++) console.log(steadyFloor(data[2 * t + 1], data[2 * t + 2]).join(" "));
