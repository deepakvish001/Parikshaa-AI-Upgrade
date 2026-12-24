const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// counters[i] is the list of [rent, comfort] of counter i.
function chooseKit(B, counters) {
  let best = new Int32Array(B + 1).fill(-1);
  best[0] = 0;
  for (const items of counters) {
    const fresh = new Int32Array(B + 1).fill(-1);
    for (const [p, h] of items)
      for (let s = p; s <= B; s++)
        if (best[s - p] >= 0 && best[s - p] + h > fresh[s]) fresh[s] = best[s - p] + h;
    best = fresh;
  }
  return best.reduce((a, b) => Math.max(a, b), -1);
}

let at = 0;
const c = data[at++], B = data[at++];
const counters = [];
for (let i = 0; i < c; i++) {
  const k = data[at++];
  const items = [];
  for (let j = 0; j < k; j++) items.push([data[at++], data[at++]]);
  counters.push(items);
}
console.log(chooseKit(B, counters));
