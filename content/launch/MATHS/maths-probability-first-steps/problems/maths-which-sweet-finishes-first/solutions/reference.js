const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 998244353;

// a * b mod M without leaving exact Number range
const mul = (a, b) => (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;

function inverse(b) {
  let r = 1, e = M - 2;
  while (e > 0) {
    if (e & 1) r = mul(r, b);
    b = mul(b, b);
    e >>= 1;
  }
  return r;
}
// Return [kaju, barfi, peda]: the chance of finishing first, modulo M.
function firstToFinish(a, b, c) {
  const s = inverse(a + b + c);
  const ab = inverse(a + b);
  const ac = inverse(a + c);
  const bc = inverse(b + c);
  const one = (x, y, u, v) => mul(mul(mul(x, y), s), (u + v) % M);
  return [one(b, c, ab, ac), one(a, c, ab, bc), one(a, b, ac, bc)];
}

const lines = [];
for (let t = 0; t < data[0]; t++) lines.push(firstToFinish(data[1 + 3 * t], data[2 + 3 * t], data[3 + 3 * t]).join(" "));
console.log(lines.join("\n"));
