const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// c[0] is the number of screws of size 1. Return the m probabilities mod 998244353.
function runOutChances(c) {
  const P = 998244353;
  const mul = (a, b) => (((a * (b >>> 16)) % P) * 65536 + a * (b & 65535)) % P;
  const power = (b, e) => {
    let r = 1;
    for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) if (e % 2 === 1) r = mul(r, b);
    return r;
  };
  const m = c.length;
  let total = 0;
  for (let i = 1; i < m; i++) total += c[i];
  const ways = Array.from({ length: m }, () => new Int32Array(total + 1));
  ways[0][0] = 1;
  for (let i = 1; i < m; i++) {
    for (let j = i; j > 0; j--) {
      const row = ways[j];
      const prev = ways[j - 1];
      for (let s = total; s >= c[i]; s--) row[s] = (row[s] + prev[s - c[i]]) % P;
    }
  }
  const inverse = [];
  for (let s = 0; s <= total; s++) inverse.push(power(c[0] + s, P - 2));
  const group = [];
  for (let j = 0; j < m; j++) {
    let sum = 0;
    for (let s = 0; s <= total; s++) if (ways[j][s]) sum = (sum + mul(ways[j][s], inverse[s])) % P;
    group.push(mul(sum, c[0]));
  }
  const choose = [];
  for (let j = 0; j < m; j++) {
    choose.push([1]);
    for (let r = 1; r <= j; r++) choose[j].push((choose[j - 1][r - 1] + (choose[j - 1][r] || 0)) % P);
  }
  const result = [];
  for (let r = 0; r < m; r++) {
    let value = 0;
    for (let j = r; j < m; j++) {
      const term = mul(choose[j][r], group[j]);
      value = (value + ((j - r) % 2 ? P - term : term)) % P;
    }
    result.push(value);
  }
  return result;
}

console.log(runOutChances(data.slice(1)).join(" "));
