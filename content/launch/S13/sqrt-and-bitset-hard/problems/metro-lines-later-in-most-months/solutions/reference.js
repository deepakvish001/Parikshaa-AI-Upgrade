const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// delay[x] holds the m delays of line x. Return the answers in the order of the lines.
function linesBeaten(n, m, t, delay) {
  const WORDS = 32, CHUNK = WORDS * 32;
  const order = [];
  for (let d = 0; d < m; d++) {
    const keys = new Float64Array(n);
    for (let x = 0; x < n; x++) keys[x] = (50000 - delay[x][d]) * n + x;
    keys.sort();
    order.push(Int32Array.from(keys, (key) => key % n));
  }
  const bits = (x) => {
    x -= (x >>> 1) & 0x55555555;
    x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
    return Math.imul((x + (x >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24;
  };
  const beaten = new Int32Array(n);
  const table = order.map(() => new Int32Array((CHUNK + 1) * WORDS));
  const spot = order.map(() => new Int32Array(n));
  const ones = new Int32Array(WORDS), twos = new Int32Array(WORDS);
  const fours = new Int32Array(WORDS), yes = new Int32Array(WORDS);
  const need = 8 - t;
  for (let low = 0; low < n; low += CHUNK) {
    const high = Math.min(n, low + CHUNK);
    for (let d = 0; d < m; d++) {
      const rows = table[d];
      rows.fill(0, 0, WORDS);
      let have = 0, shown = 0, last = -1;
      for (const y of order[d]) {
        if (delay[y][d] !== last) {
          shown = have;
          last = delay[y][d];
        }
        spot[d][y] = shown * WORDS;
        if (low <= y && y < high) {
          rows.copyWithin((have + 1) * WORDS, have * WORDS, (have + 1) * WORDS);
          have++;
          rows[have * WORDS + ((y - low) >> 5)] |= 1 << ((y - low) & 31);
        }
      }
    }
    for (let x = 0; x < n; x++) {
      ones.fill(need & 1 ? -1 : 0);
      twos.fill(need & 2 ? -1 : 0);
      fours.fill(need & 4 ? -1 : 0);
      yes.fill(0);
      for (let d = 0; d < m; d++) {
        const rows = table[d], from = spot[d][x];
        for (let w = 0; w < WORDS; w++) {
          const mask = rows[from + w];
          const carry = ones[w] & mask;
          ones[w] ^= mask;
          const more = twos[w] & carry;
          twos[w] ^= carry;
          yes[w] |= fours[w] & more;
          fours[w] ^= more;
        }
      }
      let sum = 0;
      for (let w = 0; w < WORDS; w++) sum += bits(yes[w]);
      beaten[x] += sum;
    }
  }
  return [...beaten];
}

const [n, m, t] = data;
const delay = [];
for (let x = 0; x < n; x++) delay.push(data.slice(3 + x * m, 3 + (x + 1) * m));
console.log(linesBeaten(n, m, t, delay).join("\n"));
