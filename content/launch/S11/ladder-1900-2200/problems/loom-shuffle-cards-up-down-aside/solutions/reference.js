const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// An arrangement is one number in base 16, at most 2^48. Packed values are code * 32 + cards used.
function spread(start, cards, from, step, how) {
  let size = 1;
  for (let k = 0; k < how; k++) size *= 3;
  const all = new Float64Array(size);
  all[0] = start * 32;
  let have = 1;
  const t = cards[0].length;
  for (let k = 0; k < how; k++) {
    const p = cards[from + k * step];
    const up = [], down = [];
    for (let h = 0; h < t; h++) {
      up[h] = p[h] - 1;
      down[p[h] - 1] = h;
    }
    for (let i = 0; i < have; i++) {
      const used = (all[i] % 32) + 1;
      let code = Math.floor(all[i] / 32), a = 0, b = 0, weight = 1;
      for (let x = 0; x < t; x++) {
        const h = code % 16;
        code = (code - h) / 16;
        a += up[h] * weight;
        b += down[h] * weight;
        weight *= 16;
      }
      all[have + 2 * i] = a * 32 + used;
      all[have + 2 * i + 1] = b * 32 + used;
    }
    have *= 3;
  }
  all.sort();
  const packed = [], ways = [];
  for (const value of all) {
    const m = packed.length;
    if (m && Math.floor(packed[m - 1] / 32) === Math.floor(value / 32)) {
      if (packed[m - 1] === value) ways[m - 1]++;
    } else {
      packed.push(value);
      ways.push(1);
    }
  }
  return [packed, ways];
}
// Return [cards used, ways], or [-1, 0].
function fewestCards(goal, cards) {
  const t = goal.length, n = cards.length, half = n >> 1;
  let start = 0, end = 0, weight = 1;
  for (let x = 0; x < t; x++) {
    start += x * weight;
    end += (goal[x] - 1) * weight;
    weight *= 16;
  }
  const [a, aw] = spread(start, cards, 0, 1, half);
  const [b, bw] = spread(end, cards, n - 1, -1, n - half);
  let best = -1, total = 0, j = 0;
  for (let i = 0; i < a.length; i++) {
    const code = Math.floor(a[i] / 32);
    while (j < b.length && Math.floor(b[j] / 32) < code) j++;
    if (j === b.length || Math.floor(b[j] / 32) !== code) continue;
    const need = (a[i] % 32) + (b[j] % 32);
    if (best < 0 || need < best) {
      best = need;
      total = 0;
    }
    if (need === best) total += aw[i] * bw[j];
  }
  return [best, total];
}

const n = data[0], t = data[1];
const goal = data.slice(2, 2 + t);
const cards = [];
for (let i = 0; i < n; i++) cards.push(data.slice(2 + t + i * t, 2 + t + (i + 1) * t));
const [best, ways] = fewestCards(goal, cards);
console.log(best < 0 ? "-1" : best + " " + ways);
