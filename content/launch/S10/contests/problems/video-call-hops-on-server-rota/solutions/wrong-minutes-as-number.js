const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

function mulMod(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function times(a, b) {
  const m = b.length;
  return a.map((row) => {
    const out = new Array(m).fill(0);
    for (let k = 0; k < m; k++) {
      if (row[k] === 0) continue;
      for (let j = 0; j < m; j++) out[j] = (out[j] + mulMod(row[k], b[k][j])) % MOD;
    }
    return out;
  });
}

// rota[d][i] has '1' at j when the hop i -> j is open in table d. queries are [n as BigInt, t].
function callRoutes(rota, queries) {
  const size = rota.length;
  const m = rota[0].length;
  const prefix = [rota[0].map((_, i) => rota[0].map((_, j) => (i === j ? 1 : 0)))];
  for (const table of rota) prefix.push(times(prefix[prefix.length - 1], table.map((row) => row.split("").map(Number))));
  const power = [prefix[size]];
  for (let b = 1; b < 60; b++) power.push(times(power[b - 1], power[b - 1]));
  const answers = [];
  for (const [exact, t] of queries) {
    const n = BigInt(Number(exact));
    let k = n / BigInt(size);
    const r = Number(n % BigInt(size));
    let vec = [new Array(m).fill(0)];
    vec[0][0] = 1;
    for (let bit = 0; k > 0n; bit++, k >>= 1n) {
      if (k & 1n) vec = times(vec, power[bit]);
    }
    if (r) vec = times(vec, prefix[r]);
    answers.push(vec[0][t - 1]);
  }
  return answers;
}

const m = Number(data[0]);
const size = Number(data[1]);
const q = Number(data[2]);
const rota = [];
for (let d = 0; d < size; d++) rota.push(data.slice(3 + d * m, 3 + (d + 1) * m));
const queries = [];
for (let i = 0, at = 3 + size * m; i < q; i++, at += 2) queries.push([BigInt(data[at]), Number(data[at + 1])]);
console.log(callRoutes(rota, queries).join("\n"));
