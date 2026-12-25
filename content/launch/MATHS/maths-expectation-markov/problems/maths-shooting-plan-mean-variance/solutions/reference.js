const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const P = 998244353;

function mul(x, y) {
  return (((x * (y >>> 16)) % P) * 65536 + x * (y & 65535)) % P;
}

function inverseOf(x) {
  let result = 1, e = P - 2;
  while (e > 0) {
    if (e & 1) result = mul(result, x);
    x = mul(x, x);
    e >>= 1;
  }
  return result;
}

// Scene v takes t[v] minutes; follow-up i goes from a[i] to b[i] with weight w[i]. Return [average, variance] mod P.
function shootStats(n, t, a, b, w) {
  const out = Array.from({ length: n + 1 }, () => []);
  const waiting = new Int32Array(n + 1);
  for (let i = 0; i < a.length; i++) {
    out[a[i]].push(i);
    waiting[b[i]]++;
  }
  const order = [];
  for (let v = 1; v <= n; v++) if (waiting[v] === 0) order.push(v);
  for (let i = 0; i < order.length; i++)
    for (const e of out[order[i]]) if (--waiting[b[e]] === 0) order.push(b[e]);
  const first = new Array(n + 1).fill(0);
  const second = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const v = order[i];
    let total = 0, mean = 0, square = 0;
    for (const e of out[v]) {
      total += w[e];
      mean = (mean + mul(w[e], first[b[e]])) % P;
      square = (square + mul(w[e], second[b[e]])) % P;
    }
    if (total > 0) {
      const share = inverseOf(total % P);
      mean = mul(mean, share);
      square = mul(square, share);
    }
    first[v] = (t[v] + mean) % P;
    second[v] = (t[v] * t[v] + mul(2 * t[v], mean) + square) % P;
  }
  return [first[1], (second[1] - mul(first[1], first[1]) + P) % P];
}

const n = data[0], m = data[1];
const t = [0, ...data.slice(2, 2 + n)];
const a = [], b = [], w = [];
for (let i = 0; i < m; i++) {
  a.push(data[2 + n + 3 * i]);
  b.push(data[3 + n + 3 * i]);
  w.push(data[4 + n + 3 * i]);
}
console.log(shootStats(n, t, a, b, w).join(" "));
