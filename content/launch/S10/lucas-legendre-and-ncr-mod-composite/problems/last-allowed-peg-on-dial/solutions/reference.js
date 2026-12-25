const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

let P = 2, F = [1], I = [1];
const mul = (x, y) => Number((BigInt(x) * BigInt(y)) % BigInt(P));

// n and K are BigInt. Return [k, mark] with k as a BigInt.
function lastPeg(n, K) {
  const p = BigInt(P);
  let top = 1n;
  while (top <= n / p) top *= p;
  let k = 0n, mark = 1, tight = true;
  for (; top > 0n; top /= p) {
    const a = Number((n / top) % p), b = Number((K / top) % p);
    const d = tight ? Math.min(a, b) : a;
    if (d < b) tight = false;
    if (d !== 0 && d !== a) mark = mul(mul(mul(mark, F[a]), I[d]), I[a - d]);
    k += BigInt(d) * top;
  }
  return [k, mark];
}

const t = Number(data[0]);
P = Number(data[1]);
F = new Array(P).fill(1);
I = new Array(P).fill(1);
for (let i = 1; i < P; i++) F[i] = mul(F[i - 1], i);
let base = F[P - 1], result = 1;
for (let e = P - 2; e > 0; e >>= 1) {
  if (e & 1) result = mul(result, base);
  base = mul(base, base);
}
I[P - 1] = result;
for (let i = P - 1; i > 0; i--) I[i - 1] = mul(I[i], i);
const out = [];
for (let i = 0; i < t; i++) out.push(lastPeg(BigInt(data[2 + 2 * i]), BigInt(data[3 + 2 * i])).join(" "));
console.log(out.join("\n"));
