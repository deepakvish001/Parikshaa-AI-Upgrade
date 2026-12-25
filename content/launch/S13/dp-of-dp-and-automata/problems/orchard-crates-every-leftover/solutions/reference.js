const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

// n is a BigInt value.
function flexibleRows(m, n, sizes) {
  // a * b % MOD without passing 2^53
  const mul = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
  const full = 2 ** m - 1;
  const many = new Array(m).fill(0);
  for (const w of sizes) many[w % m]++;

  // all sets of leftovers that can appear, as bit masks
  const number = new Int32Array(1 << m).fill(-1);
  number[1] = 0;
  const sets = [1];
  const after = [];
  for (let s = 0; s < sets.length; s++) {
    const have = sets[s];
    const to = new Int32Array(m);
    for (let r = 0; r < m; r++) {
      if (!many[r]) continue;
      const grown = have | (((have << r) | (have >> (m - r))) & full);
      if (number[grown] < 0) {
        number[grown] = sets.length;
        sets.push(grown);
      }
      to[r] = number[grown];
    }
    after.push(to);
  }

  // the polynomial: a set with h * (its period) = m waits with the same number of types
  let poly = [1];
  for (let h = 1; h <= m; h++) {
    if (m % h) continue;
    let stay = 0;
    for (let r = 0; r < m; r++) if ((r * h) % m === 0) stay += many[r];
    for (let turn = 0; turn < m / h; turn++) {
      const longer = [0, ...poly];
      for (let i = 0; i < poly.length; i++) {
        longer[i] = (longer[i] + mul(MOD - stay, poly[i])) % MOD;
      }
      poly = longer;
    }
  }
  const order = poly.length - 1;

  // terms[j] is the answer for a row of j baskets
  let ways = sets.map((have) => (have === full ? 1 : 0));
  const terms = [];
  for (let j = 0; j < order; j++) {
    terms.push(ways[0]);
    ways = after.map((to) => {
      let total = 0;
      for (let r = 0; r < m; r++) total += many[r] * ways[to[r]];
      return total % MOD;
    });
  }

  // x^n modulo the polynomial
  let power = new Array(order).fill(0);
  power[0] = 1;
  for (const bit of n.toString(2)) {
    const square = new Array(2 * order).fill(0);
    const shift = bit === "1" ? 1 : 0;
    for (let i = 0; i < order; i++) {
      for (let j = 0; j < order; j++) {
        square[i + j + shift] = (square[i + j + shift] + mul(power[i], power[j])) % MOD;
      }
    }
    for (let top = 2 * order - 1; top >= order; top--) {
      const x = MOD - square[top];
      for (let i = 0; i < order; i++) {
        square[top - order + i] = (square[top - order + i] + mul(x, poly[i])) % MOD;
      }
    }
    power = square.slice(0, order);
  }
  let answer = 0;
  for (let i = 0; i < order; i++) answer = (answer + mul(power[i], terms[i])) % MOD;
  return answer;
}

const m = Number(data[0]);
const k = Number(data[1]);
console.log(flexibleRows(m, BigInt(data[2]), data.slice(3, 3 + k).map(Number)));
