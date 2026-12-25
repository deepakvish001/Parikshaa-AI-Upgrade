const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = (1n << 61n) - 1n;
const BASE = 131542391n;

function powm(e) {
  let r = 1n;
  let b = BASE;
  for (; e > 0n; e >>= 1n, b = (b * b) % MOD) if (e & 1n) r = (r * b) % MOD;
  return r;
}

// plates[i] is {word} or {a, b} with 1-based a, b. Return the answers as BigInt.
function firstDifferences(plates, asks) {
  const size = [0n];
  const value = [0n];
  const power = [1n];
  const pre = [null];
  for (const p of plates) {
    if (p.word) {
      const h = [0n];
      for (let i = 0; i < p.word.length; i++) h.push((h[i] * BASE + BigInt(p.word.charCodeAt(i))) % MOD);
      pre.push(h);
      size.push(BigInt(p.word.length));
      value.push(h[p.word.length]);
      power.push(powm(BigInt(p.word.length)));
    } else {
      pre.push(null);
      size.push(size[p.a] + size[p.b]);
      value.push((value[p.a] * power[p.b] + value[p.b]) % MOD);
      power.push((power[p.a] * power[p.b]) % MOD);
    }
  }
  const prefix = (v, k) => {
    let h = 0n;
    while (pre[v] === null) {
      const { a, b } = plates[v - 1];
      if (k <= size[a]) v = a;
      else {
        h = (h * power[a] + value[a]) % MOD;
        k -= size[a];
        v = b;
      }
    }
    return (h * powm(k) + pre[v][Number(k)]) % MOD;
  };
  return asks.map(([x, y]) => {
    if (size[x] === size[y] && value[x] === value[y]) return 0n;
    let lo = 0n;
    let hi = size[x] < size[y] ? size[x] : size[y];
    while (lo < hi) {
      const mid = (lo + hi + 1n) / 2n;
      if (prefix(x, mid) === prefix(y, mid)) lo = mid;
      else hi = mid - 1n;
    }
    return lo + 1n;
  });
}

const m = Number(data[0]);
let at = 2;
const plates = [];
for (let i = 0; i < m; i++) {
  if (data[at] === "C") {
    plates.push({ word: data[at + 1] });
    at += 2;
  } else {
    plates.push({ a: Number(data[at + 1]), b: Number(data[at + 2]) });
    at += 3;
  }
}
const asks = [];
for (let i = 0; i < Number(data[1]); i++) asks.push([Number(data[at + 2 * i]), Number(data[at + 2 * i + 1])]);
console.log(firstDifferences(plates, asks).join("\n"));
