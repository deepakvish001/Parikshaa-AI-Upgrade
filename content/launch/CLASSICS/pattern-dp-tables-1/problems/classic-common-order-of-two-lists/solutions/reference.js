const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function sharedStops(a, b) {
  const where = new Int32Array(1000001);
  for (let j = 0; j < b.length; j++) where[b[j]] = j + 1;
  const ends = [];
  for (const x of a) {
    const p = where[x];
    if (p === 0) continue;
    let low = 0;
    let high = ends.length;
    while (low < high) {
      const middle = (low + high) >> 1;
      if (ends[middle] < p) low = middle + 1;
      else high = middle;
    }
    ends[low] = p;
  }
  return ends.length;
}

const n = data[0];
const m = data[1];
console.log(sharedStops(data.slice(2, 2 + n), data.slice(2 + n, 2 + n + m)));
