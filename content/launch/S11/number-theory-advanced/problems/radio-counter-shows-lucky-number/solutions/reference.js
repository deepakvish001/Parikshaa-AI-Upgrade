const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const mulMod = (x, y, m) => (((x * (y >>> 16)) % m) * 65536 + x * (y & 65535)) % m;

function powMod(b, e, m) {
  let r = 1 % m;
  for (; e > 0; e = Math.floor(e / 2)) {
    if (e % 2 === 1) r = mulMod(r, b, m);
    b = mulMod(b, b, m);
  }
  return r;
}

// Smallest t >= 1 with x * a^t = y (mod m) for x on the pure loop, or 0 if there is none.
function firstStep(m, a, x, y) {
  const block = Math.floor(Math.sqrt(m)) + 1;
  const table = new Map();
  let value = y;
  for (let j = 0; j < block; j++) {
    table.set(value, j);
    value = mulMod(value, a, m);
  }
  const jump = powMod(a, block, m);
  value = x;
  for (let i = 1; i <= block; i++) {
    value = mulMod(value, jump, m);
    const j = table.get(value);
    if (j !== undefined) {
      const t = i * block - j;
      return mulMod(x, powMod(a, t, m), m) === y ? t : 0;
    }
  }
  return 0;
}

// Return how many minutes in 1..N the counter shows b. N and the result are BigInt.
function countShows(m, a, b, N) {
  let x = 1 % m;
  let total = 0n;
  for (let i = 0n; i < N && i < 30n; i++) {
    x = mulMod(x, a, m);
    if (x === b) total++;
  }
  const left = N - 30n;
  if (left <= 0n) return total;
  const t = BigInt(firstStep(m, a, x, b));
  if (t > 0n && t <= left) {
    const length = BigInt(firstStep(m, a, x, x));
    total += (left - t) / length + 1n;
  }
  return total;
}

console.log(String(countShows(Number(data[0]), Number(data[1]), Number(data[2]), BigInt(data[3]))));
