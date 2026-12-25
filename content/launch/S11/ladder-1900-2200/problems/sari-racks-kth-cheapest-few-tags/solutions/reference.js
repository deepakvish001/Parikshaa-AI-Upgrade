const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const racks = [];
let usedCalls = 0;

function ask(i, j) {
  if (++usedCalls > 2500) {
    console.log("Too many questions");
    process.exit(0);
  }
  if (!(i >= 1 && i <= racks.length && j >= 1 && j <= racks[i - 1].length)) {
    console.log("No such tag");
    process.exit(0);
  }
  return racks[i - 1][j - 1];
}

// Return the k-th cheapest price. ask(i, j) reads the j-th price of rack i.
function findPrice(m, k, size) {
  const start = new Array(m).fill(0);
  const seenAt = new Array(m).fill(-1);
  const seen = new Array(m).fill(0);
  let step = 1 << 20;
  while (true) {
    let live = 0;
    for (let i = 0; i < m; i++) if (start[i] < size[i]) live++;
    const share = Math.max(1, Math.floor(k / live));
    while (step > share) step /= 2;
    let best = 0;
    let chosen = -1;
    let last = 0;
    for (let i = 0; i < m; i++) {
      if (start[i] >= size[i]) continue;
      const j = Math.min(start[i] + step, size[i]) - 1;
      if (seenAt[i] !== j) {
        seenAt[i] = j;
        seen[i] = ask(i + 1, j + 1);
      }
      if (chosen < 0 || seen[i] < best) {
        best = seen[i];
        chosen = i;
        last = j;
      }
    }
    const gone = last - start[chosen] + 1;
    if (gone >= k) return best;
    k -= gone;
    start[chosen] = last + 1;
  }
}

const m = data[0];
const k = data[1];
let at = 2;
for (let i = 0; i < m; i++) {
  const size = data[at];
  racks.push(data.slice(at + 1, at + 1 + size));
  at += 1 + size;
}
console.log(findPrice(m, k, racks.map((r) => r.length)));
