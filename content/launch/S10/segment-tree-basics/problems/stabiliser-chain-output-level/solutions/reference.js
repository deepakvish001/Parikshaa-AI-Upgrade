const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events: array of [type, i or l, x or r, y or v]. Return the answers of type 2.
function outputLevels(shift, base, events) {
  const n = shift.length;
  let size = 1;
  while (size < n) size *= 2;
  const add = new Array(2 * size).fill(0);
  const low = new Array(2 * size).fill(-Infinity);
  for (let i = 0; i < n; i++) {
    add[size + i] = shift[i];
    low[size + i] = base[i];
  }
  const pull = (v) => {
    const f = 2 * v;
    const g = f + 1;
    add[v] = add[f] + add[g];
    low[v] = Math.max(low[f] + add[g], low[g]);
  };
  for (let v = size - 1; v > 0; v--) pull(v);
  const answers = [];
  for (const [kind, i, x, y] of events) {
    if (kind === 1) {
      let v = size + i - 1;
      add[v] = x;
      low[v] = y;
      for (v >>= 1; v > 0; v >>= 1) pull(v);
      continue;
    }
    const left = [];
    const right = [];
    for (let lo = size + i - 1, hi = size + x; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) left.push(lo++);
      if (hi & 1) right.push(--hi);
    }
    let level = y;
    for (const v of left.concat(right.reverse())) level = Math.max(level + add[v], low[v]);
    answers.push(level);
  }
  return answers;
}

const [n, q] = data;
const shift = data.slice(2, 2 + n);
const base = data.slice(2 + n, 2 + 2 * n);
const events = [];
for (let i = 0, p = 2 + 2 * n; i < q; i++, p += 4) events.push(data.slice(p, p + 4));
console.log(outputLevels(shift, base, events).join("\n"));
