const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

const mulMod = (a, b) => {
  let r = (Math.imul(a, b) - Math.imul(Math.floor((a * b) / MOD), MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
};
const dot = (row, col) => {
  let v = 0;
  for (let m = 0; m < row.length; m++) v = (v + mulMod(row[m], col[m])) % MOD;
  return v;
};
const columns = (x) => x.map((_, j) => x.map((row) => row[j]));
const times = (x, y) => {
  const cols = columns(y);
  return x.map((row) => cols.map((col) => dot(row, col)));
};

// queries holds [s, t, lo, hi]: gardens (numbers, from 1) and two BigInts.
function windowWalks(ways, queries) {
  const k = ways.length;
  let step = ways.map((row) => row.map((x) => x % MOD));
  let total = ways.map((_, i) => ways.map((__, j) => (i === j ? 1 : 0)));
  const jumps = [];
  const sums = [];
  for (let level = 0; level < 60; level++) {
    jumps.push(columns(step));
    sums.push(columns(total));
    const more = times(total, step);
    total = total.map((row, i) => row.map((x, j) => (x + more[i][j]) % MOD));
    step = times(step, step);
  }
  const shorter = (s, t, length) => {
    let row = ways.map((_, i) => (i === s ? 1 : 0));
    let found = 0;
    const bits = length.toString(2);
    for (let j = 0; j < bits.length; j++) {
      if (bits[bits.length - 1 - j] !== "1") continue;
      found = (found + dot(row, sums[j][t])) % MOD;
      row = jumps[j].map((col) => dot(row, col));
    }
    return found;
  };
  return queries.map(([s, t, lo, hi]) => (shorter(s - 1, t - 1, hi + 1n) - shorter(s - 1, t - 1, lo) + MOD) % MOD);
}

const k = Number(data[0]);
const q = Number(data[1]);
const ways = Array.from({ length: k }, (_, i) => data.slice(2 + i * k, 2 + (i + 1) * k).map(Number));
const queries = [];
for (let i = 0, at = 2 + k * k; i < q; i++, at += 4) {
  queries.push([Number(data[at]), Number(data[at + 1]), BigInt(data[at + 2]), BigInt(data[at + 3])]);
}
console.log(windowWalks(ways, queries).join("\n"));
