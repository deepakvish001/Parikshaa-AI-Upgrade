const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const MOD = 1000000007;
const DONE = 1 << 20;
const mul = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;

function times(a, b) {
  const size = b.length;
  return a.map((row) => {
    const out = new Array(size).fill(0);
    for (let k = 0; k < size; k++) {
      if (row[k] === 0) continue;
      for (let j = 0; j < size; j++) if (b[k][j] !== 0) out[j] = (out[j] + mul(row[k], b[k][j])) % MOD;
    }
    return out;
  });
}

function largest(state) {
  let most = 0;
  for (; state > 0; state >>= 3) most = Math.max(most, state & 7);
  return most;
}

// The state (3 bits a column) after a row with the chosen cells in mask, or -1. Not started: 0. Finished: DONE.
function step(state, mask, m) {
  if (state === DONE) return mask === 0 ? DONE : -1;
  if (mask === 0) return state === 0 ? 0 : largest(state) === 1 ? DONE : -1;
  let all = []; // the old row, then the new row
  for (let j = 0; j < m; j++) all.push((state >> (3 * j)) & 7);
  for (let j = 0; j < m; j++) all.push((mask >> j) & 1 ? 10 + j : 0);
  const join = (a, b) => {
    if (a && b) all = all.map((x) => (x === b ? a : x));
  };
  for (let j = 0; j < m; j++) {
    join(all[m + j], all[j]);
    if (j) join(all[m + j], all[m + j - 1]);
  }
  const name = new Map([[0, 0]]);
  let after = 0;
  for (let j = 0; j < m; j++) {
    const x = all[m + j];
    if (!name.has(x)) name.set(x, name.size);
    after |= name.get(x) << (3 * j);
  }
  return all.slice(0, m).every((x) => name.has(x)) ? after : -1;
}

// n is a BigInt. Return the number of plots modulo 10^9 + 7.
function plotCount(n, m, p, pattern) {
  const order = [0, DONE];
  const to = [];
  for (let s = 0; s < order.length; s++) {
    to.push([]);
    for (let mask = 0; mask < 1 << m; mask++) {
      const after = step(order[s], mask, m);
      if (after >= 0 && !order.includes(after)) order.push(after);
      to[s].push(order.indexOf(after));
    }
  }
  const size = order.length;
  const rows = pattern.map((text) => {
    let rocks = 0;
    for (let j = 0; j < m; j++) if (text[j] === "#") rocks |= 1 << j;
    return to.map((row) => {
      const out = new Array(size).fill(0);
      row.forEach((after, mask) => {
        if ((mask & rocks) === 0 && after >= 0) out[after]++;
      });
      return out;
    });
  });
  let copy = rows.reduce((a, b) => times(a, b));
  let ways = [new Array(size).fill(0)];
  ways[0][0] = 1;
  let copies = n / BigInt(p);
  while (copies > 0n) {
    if (copies & 1n) ways = times(ways, copy);
    copies >>= 1n;
    if (copies > 0n) copy = times(copy, copy);
  }
  for (let r = 0; r < Number(n % BigInt(p)); r++) ways = times(ways, rows[r]);
  let total = 0;
  for (let s = 1; s < size; s++) if (order[s] === DONE || largest(order[s]) === 1) total += ways[0][s];
  return total % MOD;
}

const m = Number(data[1]);
const p = Number(data[2]);
console.log(String(plotCount(BigInt(data[0]), m, p, data.slice(3, 3 + p))));
