const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// (x * y) % m without losing digits, for m up to 2^30
function mul(x, y, m) {
  return (((x * (y >>> 16)) % m) * 65536 + x * (y & 65535)) % m;
}

// smallest k >= 1 with a^k = b (mod m), or -1
function firstExponent(a, b, m) {
  const n = Math.floor(Math.sqrt(m)) + 1;
  const table = new Map();
  let x = b;
  let step = 1;
  for (let j = 0; j < n; j++) {
    table.set(x, j);
    x = mul(x, a, m);
    step = mul(step, a, m);
  }
  x = 1;
  for (let i = 1; i <= n; i++) {
    x = mul(x, step, m);
    const j = table.get(x);
    if (j !== undefined) return i * n - j;
  }
  return -1;
}

// Return [count of balls in low..high showing b, first such ball or -1].
function ballWindow(a, b, m, low, high) {
  let k = b === 1 ? 0 : firstExponent(a, b, m);
  if (k < 0) return [0, -1];
  const period = firstExponent(a, 1, m);
  if (k < low) {
    // the remainder form keeps every value below 2^53
    const r = (low - k) % period;
    k = r === 0 ? low : low + (period - r);
  }
  if (k > high) return [0, -1];
  return [(high - k - ((high - k) % period)) / period + 1, k];
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(ballWindow(...data.slice(5 * i + 1, 5 * i + 6)).join(" "));
console.log(out.join("\n"));
