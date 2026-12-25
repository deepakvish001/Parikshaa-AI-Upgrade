const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[i] happens at minute i + 1: [e, [a, b, c]] is a card, [0, signals] is a wish. Return an array of minutes.
function lastMinutes(n, events) {
  const words = (n >> 5) + 1;
  const row = new Array(n + 1);
  const until = new Int32Array(n + 1);
  const answers = [];
  events.forEach(([life, signals], i) => {
    const now = i + 1, wish = life === 0;
    let e = life, last = 1e9, left = new Int32Array(words), w = 0;
    for (const s of signals) left[s >> 5] |= 1 << (s & 31);
    while (true) {
      while (w < words && left[w] === 0) w++;
      if (w === words) break;
      const p = (w << 5) + 31 - Math.clz32(left[w] & -left[w]);
      if (until[p] < now + (wish ? 1 : 0)) {
        last = 0;
        if (!wish) {
          row[p] = left;
          until[p] = e;
        }
        break;
      }
      if (!wish && until[p] < e) {
        [row[p], left] = [left, row[p]];
        [until[p], e] = [e, until[p]];
      }
      if (until[p] < last) last = until[p];
      const other = row[p];
      for (let j = w; j < words; j++) left[j] ^= other[j];
    }
    if (wish) answers.push(last);
  });
  return answers;
}

const [n, q] = data;
let at = 2;
const events = [];
for (let i = 0; i < q; i++) {
  const size = data[at] === 1 ? 3 : data[at + 1];
  events.push([data[at] === 1 ? data[at + 1] : 0, data.slice(at + 2, at + 2 + size)]);
  at += 2 + size;
}
console.log(lastMinutes(n, events).join("\n"));
