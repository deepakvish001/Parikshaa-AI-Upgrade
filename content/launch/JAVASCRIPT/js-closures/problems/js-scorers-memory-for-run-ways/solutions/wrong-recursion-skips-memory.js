const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const next = () => data[at++];
const MOD = 1000000007;

function memoize(fn) {
  const cache = new Map();
  const memo = (...args) => {
    const key = args.join(",");
    const plain = (...a) => fn(plain, ...a);
    if (!cache.has(key)) cache.set(key, fn(plain, ...args));
    return cache.get(key);
  };
  return memo;
}

let runsOfFn = 0;
function makeCounter(shots) {
  return memoize((self, balls, runs) => {
    runsOfFn++;
    if (runs < 0) return 0;
    if (balls === 0) return runs === 0 ? 1 : 0;
    let total = 0;
    for (const s of shots) total = (total + self(balls - 1, runs - s)) % MOD;
    return total;
  });
}

const readShots = () => {
  const k = next();
  const shots = [];
  for (let i = 0; i < k; i++) shots.push(next());
  return shots;
};
const counters = [makeCounter(readShots()), makeCounter(readShots())];
const q = next();
const out = [];
for (let i = 0; i < q; i++) {
  const who = next();
  const balls = next();
  const runs = next();
  const before = runsOfFn;
  const answer = counters[who - 1](balls, runs);
  out.push(answer + " " + (runsOfFn - before));
}
console.log(out.join("\n"));
