const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;

const NEVER = 9;

// cost[S] = how many pairs we lose if all border places of the set S must hold a trader who stays free.
// Returns the list after place (row, j) and how much the best number of pairs grows (0 or 1).
function nextList(cost, j, taken) {
  const here = 1 << j;
  const left = here >> 1;
  const fresh = cost.map((plain, S) => {
    if (S & here) return taken ? cost[S ^ here] : NEVER;
    if (taken) {
      if (cost[S | here] < NEVER && !(left && !(S & left) && cost[S | left] < NEVER)) plain = Math.min(plain, cost[S | here] - 1); // a pair with the trader above
      if (left && !(S & left) && cost[S | left] < NEVER) plain = Math.min(plain, cost[S | left] - 1); // with the left one
    }
    return plain;
  });
  const grow = fresh[0] < 0 ? 1 : 0;
  return [fresh.map((x) => (x < NEVER ? x + grow : x)), grow];
}

const timesMod = (a, b) => Number((BigInt(a) * BigInt(b)) % BigInt(MOD));

// Return the expected number of pairs modulo 998244353.
function expectedPairs(r, c, open) {
  // number all lists that can appear before column j, and write down their moves
  const number = [];
  const order = [];
  const moves = [];
  for (let j = 0; j < c; j++) {
    number.push(new Map());
    order.push([]);
    moves.push([]);
  }
  const idOf = (j, cost) => {
    const key = cost.join("");
    if (!number[j].has(key)) {
      number[j].set(key, order[j].length);
      order[j].push(cost);
    }
    return number[j].get(key);
  };
  const first = new Array(1 << c).fill(NEVER);
  first[0] = 0;
  idOf(0, first);
  let changed = true;
  while (changed) {
    changed = false;
    for (let j = 0; j < c; j++) {
      while (moves[j].length < order[j].length) {
        changed = true;
        const cost = order[j][moves[j].length];
        const [withTrader, grow] = nextList(cost, j, true);
        const [without] = nextList(cost, j, false);
        const after = (j + 1) % c;
        moves[j].push([idOf(after, withTrader), idOf(after, without), grow]);
      }
    }
  }

  let inverse = 1;
  let base = 100;
  for (let e = MOD - 2; e > 0; e = Math.floor(e / 2)) {
    if (e % 2 === 1) inverse = timesMod(inverse, base);
    base = timesMod(base, base);
  }
  // chance[s] is kept without the factor (1/100)^(places so far), which is in scale
  let chance = new Array(order[0].length).fill(0);
  chance[0] = 1;
  let scale = 1;
  let answer = 0;
  for (let i = 0; i < r; i++) {
    for (let j = 0; j < c; j++) {
      const yes = open[i][j];
      const following = new Array(order[(j + 1) % c].length).fill(0);
      let grown = 0;
      for (let s = 0; s < chance.length; s++) {
        if (chance[s] === 0) continue;
        const [a, b, grow] = moves[j][s];
        following[a] = (following[a] + chance[s] * yes) % MOD;
        following[b] = (following[b] + chance[s] * (100 - yes)) % MOD;
        if (grow) grown = (grown + chance[s] * yes) % MOD;
      }
      scale = timesMod(scale, inverse);
      answer = (answer + timesMod(grown, scale)) % MOD;
      chance = following;
    }
  }
  return answer;
}

const [r, c] = data;
const open = [];
for (let i = 0; i < r; i++) open.push(data.slice(2 + i * c, 2 + i * c + c));
console.log(expectedPairs(r, c, open));
