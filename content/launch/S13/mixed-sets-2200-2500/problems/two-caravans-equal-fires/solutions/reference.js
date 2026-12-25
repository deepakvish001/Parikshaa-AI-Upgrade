const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countCamps(A, B) {
  const common = (a, b) => {
    while (b !== 0) [a, b] = [b, a % b];
    return a;
  };
  const top = Math.min(A, B);
  const mu = new Int32Array(top + 1).fill(1);
  const done = new Uint8Array(top + 1);
  for (let p = 2; p <= top; p++) {
    if (done[p]) continue;
    for (let x = p; x <= top; x += p) {
      done[x] = 1;
      mu[x] = -mu[x];
    }
    for (let x = p * p; x <= top; x += p * p) mu[x] = 0;
  }
  let total = 0;
  for (let g = 1; g <= top && g * g <= A + B; g++) {
    const last = Math.floor(top / g);
    for (let d = 1; d <= last; d++) {
      if (mu[d] === 0) continue;
      const u = Math.floor(A / (g * d)), v = Math.floor(B / (g * d)), step = g / common(g, d);
      const rest = u % step, over = v % step;
      let pairs = ((u - rest) / step) * v + rest * ((v - over) / step);
      if (rest + over >= step) pairs += rest + over - step + 1;
      total += mu[d] * pairs;
    }
  }
  return total;
}

console.log(String(countCamps(data[0], data[1])));
