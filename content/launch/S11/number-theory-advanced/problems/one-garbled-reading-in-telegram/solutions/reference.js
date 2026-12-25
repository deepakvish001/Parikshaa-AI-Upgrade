const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const P = 998244353;
const mul = (a, b) => (((a * (b >>> 16)) % P) * 65536 + a * (b & 65535)) % P;

function power(b, e) {
  let r = 1;
  for (; e > 0; e >>= 1, b = mul(b, b)) if (e & 1) r = mul(r, b);
  return r;
}

// Return [hour, true value] of the changed reading, or [0, 0]. y[0] is the reading of hour 1.
function findGarbled(d, y) {
  const order = d + 1;
  const inverse = [0, 1];
  for (let i = 2; i <= order; i++) inverse.push(P - mul(Math.floor(P / i), inverse[P % i]));
  const choose = [1];
  for (let t = 0; t < order; t++) choose.push(mul(mul(choose[t], order - t), inverse[t + 1]));
  const coefficient = (t) => ((order - t) % 2 === 0 ? choose[t] : P - choose[t]);
  let first = 0;
  let second = 0;
  for (let t = 0; t <= order; t++) {
    first = (first + mul(coefficient(t), y[t])) % P;
    second = (second + mul(coefficient(t), y[t + 1])) % P;
  }
  if (first === 0 && second === 0) return [0, 0];
  const top = (mul(second, d + 3) - first + P) % P;
  const hour = mul(top, power((second - first + P) % P, P - 2));
  let error = second;
  if (hour <= d + 2) error = mul(first, power(coefficient(hour - 1), P - 2));
  return [hour, (y[hour - 1] - error + P) % P];
}

console.log(findGarbled(data[0], data.slice(1)).join(" "));
