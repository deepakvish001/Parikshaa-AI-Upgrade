const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const MODS = [2147483647, 2147483629];
const BASE = 131542;
function mulmod(a, b, m) {
  return (((a * (b >>> 16)) % m) * 65536 + a * (b & 65535)) % m;
}

// Return the number of ordered pairs of different strips that work.
function countPairs(ring, strips) {
  const size = ring.length;
  const fail = new Int32Array(size);
  for (let i = 1, k = 0; i < size; i++) {
    while (k && ring[i] !== ring[k]) k = fail[k - 1];
    if (ring[i] === ring[k]) k++;
    fail[i] = k;
  }
  let period = size - fail[size - 1];
  if (size % period) period = size;
  const found = new Map();
  const lengths = new Set();
  for (const word of strips) {
    const h = [0, 0];
    for (let i = 0; i < word.length; i++)
      for (let t = 0; t < 2; t++) h[t] = (mulmod(h[t], BASE, MODS[t]) + word.charCodeAt(i)) % MODS[t];
    const key = word.length + ":" + h[0] + ":" + h[1];
    found.set(key, (found.get(key) || 0) + 1);
    lengths.add(word.length);
  }
  const useful = [...lengths].filter((l) => lengths.has(size - l));
  const prefix = MODS.map(() => new Array(2 * size + 1).fill(0));
  const power = MODS.map(() => new Array(2 * size + 1).fill(1));
  for (let t = 0; t < 2; t++)
    for (let i = 0; i < 2 * size; i++) {
      prefix[t][i + 1] = (mulmod(prefix[t][i], BASE, MODS[t]) + ring.charCodeAt(i % size)) % MODS[t];
      power[t][i + 1] = mulmod(power[t][i], BASE, MODS[t]);
    }
  const piece = (start, length) => {
    let key = String(length);
    for (let t = 0; t < 2; t++)
      key += ":" + ((prefix[t][start + length] - mulmod(prefix[t][start], power[t][length], MODS[t]) + MODS[t]) % MODS[t]);
    return key;
  };
  let total = 0;
  for (let turn = 0; turn < period; turn++) {
    for (const l of useful) {
      const left = piece(turn, l);
      const right = piece(turn + l, size - l);
      const a = found.get(left) || 0;
      total += a * (found.get(right) || 0);
      if (left === right) total -= a;
    }
  }
  return total;
}

const n = Number(data[1]);
console.log(String(countPairs(data[0], data.slice(2, 2 + n))));
