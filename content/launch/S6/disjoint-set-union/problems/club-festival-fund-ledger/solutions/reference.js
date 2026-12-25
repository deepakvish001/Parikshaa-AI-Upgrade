const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function root(parent, x) {
  while (parent[x] !== x) {
    parent[x] = parent[parent[x]];
    x = parent[x];
  }
  return x;
}

// entries[i] is [t, a, b]. Return one number for each entry with t = 3.
function fundLedger(n, entries) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Array(n + 1).fill(1);
  const box = new Array(n + 1).fill(0);
  const answers = [];
  for (const [t, a, b] of entries) {
    let ra = root(parent, a);
    if (t === 1) {
      let rb = root(parent, b);
      if (ra === rb) continue;
      if (size[ra] < size[rb]) [ra, rb] = [rb, ra];
      parent[rb] = ra;
      size[ra] += size[rb];
      box[ra] += box[rb];
    } else if (t === 2) {
      box[ra] += b;
    } else if (box[ra] >= b) {
      box[ra] -= b;
      answers.push(box[ra]);
    } else {
      answers.push(-1);
    }
  }
  return answers;
}

const n = data[0];
const entries = [];
for (let i = 0; i < data[1]; i++) entries.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(fundLedger(n, entries).join("\n"));
