const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function expectedStretches(days, pilots) {
  const M = 998244353;
  const mul = (x, y) => {
    const quotient = Math.floor((x * y) / M);
    let r = (Math.imul(x, y) - Math.imul(quotient, M)) | 0;
    if (r < 0) r += M;
    if (r >= M) r -= M;
    return r;
  };
  const power = (b, e) => {
    let out = 1;
    for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) if (e % 2) out = mul(out, b);
    return out;
  };
  const inv100 = power(100, M - 2);
  const chance = [];
  const back = [0];
  for (let p = 0; p <= 100; p++) chance.push(mul(p, inv100));
  for (let p = 1; p <= 100; p++) back.push(mul(100, power(p, M - 2)));
  const events = [[1, 0, 0]];
  for (const [l, r, p] of pilots) {
    events.push([l, 1, p]);
    if (r < days) events.push([r + 1, -1, p]);
  }
  events.sort((u, v) => u[0] - v[0]);
  let total = 0;
  let previous = 0;
  let product = 1;
  let zeros = 0;
  let i = 0;
  while (i < events.length) {
    const day = events[i][0];
    let started = 1;
    let sure = 0;
    while (i < events.length && events[i][0] === day) {
      const [, kind, p] = events[i];
      if (kind === 1) {
        if (p === 0) {
          zeros++;
          sure++;
        } else {
          product = mul(product, chance[p]);
          started = mul(started, chance[p]);
        }
      } else if (kind === -1) {
        if (p === 0) zeros--;
        else product = mul(product, back[p]);
      }
      i++;
    }
    const now = zeros ? 0 : product;
    const both = sure ? 0 : mul(previous, started);
    total = (total + now - both + M) % M;
    previous = now;
  }
  return total;
}

const pilots = [];
for (let i = 0; i < data[1]; i++) pilots.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(String(expectedStretches(data[0], pilots)));
