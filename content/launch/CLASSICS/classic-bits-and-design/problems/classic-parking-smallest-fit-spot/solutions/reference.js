const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(h, x) {
  let i = h.length;
  h.push(x);
  while (i > 0 && h[(i - 1) >> 1] > x) {
    h[i] = h[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  h[i] = x;
}
function pop(h) {
  const top = h[0];
  const x = h.pop();
  if (!h.length) return top;
  let i = 0;
  while (2 * i + 1 < h.length) {
    let c = 2 * i + 1;
    if (c + 1 < h.length && h[c + 1] < h[c]) c++;
    if (h[c] >= x) break;
    h[i] = h[c];
    i = c;
  }
  h[i] = x;
  return top;
}

// spots[i] is the size of spot i + 1; events are [1, v, s] or [2, v].
function parking(spots, events) {
  const free = [[], [], [], []];
  spots.forEach((s, i) => free[s].push(i + 1));
  const where = new Map();
  return events.map(([kind, v, s]) => {
    if (kind === 1) {
      for (let z = s; z <= 3; z++) {
        if (free[z].length) {
          const spot = pop(free[z]);
          where.set(v, spot);
          return spot;
        }
      }
      return -1;
    }
    if (!where.has(v)) return -1;
    const spot = where.get(v);
    where.delete(v);
    push(free[spots[spot - 1]], spot);
    return spot;
  });
}

let at = 0;
const n = data[at++], q = data[at++];
const spots = data.slice(at, at + n);
at += n;
const events = [];
for (let k = 0; k < q; k++) {
  const kind = data[at++], v = data[at++];
  events.push(kind === 1 ? [kind, v, data[at++]] : [kind, v]);
}
console.log(parking(spots, events).join("\n"));
