const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// companies[i] = { w, drills: [[a, b], ...] }. Return the largest value.
function bestVisit(days, fee, companies) {
  const starts = Array.from({ length: days + 1 }, () => []);
  companies.forEach(({ drills }, c) => {
    for (const [a, b] of drills) starts[a].push([b, c]);
  });
  let size = 1;
  while (size < days + 2) size *= 2;
  const total = new Float64Array(2 * size);
  const top = new Float64Array(2 * size);
  const add = (day, change) => {
    let p = day + size;
    total[p] += change;
    top[p] = Math.max(0, total[p]);
    for (p >>= 1; p >= 1; p >>= 1) {
      total[p] = total[2 * p] + total[2 * p + 1];
      top[p] = Math.max(top[2 * p], total[2 * p] + top[2 * p + 1]);
    }
  };
  const first = new Int32Array(companies.length).fill(days + 1);
  const second = new Int32Array(companies.length).fill(days + 1);
  let best = 0;
  for (let left = days; left >= 1; left--) {
    add(left, -fee);
    for (const [b, c] of starts[left]) {
      const w = companies[c].w;
      const r1 = first[c];
      const r2 = second[c];
      if (b < r1) {
        add(b, w);
        add(r1, -2 * w);
        add(r2, w);
        second[c] = r1;
        first[c] = b;
      } else if (b < r2) {
        add(b, -w);
        add(r2, w);
        second[c] = b;
      }
    }
    best = Math.max(best, top[1]);
  }
  return best;
}

let at = 3;
const companies = [];
for (let i = 0; i < data[2]; i++) {
  const w = data[at++];
  const k = data[at++];
  const drills = [];
  for (let j = 0; j < k; j++, at += 2) drills.push([data[at], data[at + 1]]);
  companies.push({ w, drills });
}
console.log(String(bestVisit(data[0], data[1], companies)));
