const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest number of stamps that make exactly c, or -1.
function fewestStamps(a, b, c) {
  if (a < b) [a, b] = [b, a];
  let r0 = a, r1 = b, s0 = 1, s1 = 0;
  while (r1) {
    const q = Math.floor(r0 / r1);
    [r0, r1, s0, s1] = [r1, r0 - q * r1, s1, s0 - q * s1];
  }
  if (c % r0) return -1;
  const step = b / r0;
  const inv = ((s0 % step) + step) % step;
  // the product can pass 2^53
  let x = Number((BigInt((c / r0) % step) * BigInt(inv)) % BigInt(step));
  const most = Math.floor(c / a);
  if (x > most) return -1;
  x += Math.floor((most - x) / step) * step;
  return x + (c - a * x) / b;
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(fewestStamps(data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]));
console.log(out.join("\n"));
