const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// dye[i] is for loom i (index 0 unused); joins holds [a, b]; questions holds [u, c].
function firstJoin(n, dye, joins, questions) {
  const never = 1000000000;
  const parent = new Int32Array(n + 1), tail = new Int32Array(n + 1);
  const after = new Int32Array(n + 1), seam = new Int32Array(n + 1).fill(never);
  for (let i = 0; i <= n; i++) parent[i] = tail[i] = i;
  const root = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  joins.forEach(([p, r], i) => {
    const a = root(p), b = root(r);
    if (a !== b) {
      parent[b] = a;
      after[tail[a]] = b;
      seam[tail[a]] = i + 1;
      tail[a] = tail[b];
    }
  });
  const place = new Int32Array(n + 1), line = [];
  for (let r = 1; r <= n; r++) {
    if (parent[r] !== r) continue;
    for (let w = r; w; w = after[w]) {
      place[w] = line.length;
      line.push(w);
    }
  }
  const table = [Int32Array.from(line, (w) => seam[w])];
  for (let width = 1; 2 * width <= n; width *= 2) {
    const row = table[table.length - 1], next = new Int32Array(row.length - width);
    for (let i = 0; i < next.length; i++) next[i] = Math.max(row[i], row[i + width]);
    table.push(next);
  }
  const highest = (from, to) => {
    const level = 31 - Math.clz32(to - from);
    return Math.max(table[level][from], table[level][to - (1 << level)]);
  };
  const spots = Array.from({ length: n + 1 }, () => []);
  line.forEach((w, i) => spots[dye[w]].push(i));
  return questions.map(([u, c]) => {
    const here = place[u], found = spots[c];
    let k = 0, end = found.length;
    while (k < end) {
      const mid = (k + end) >> 1;
      if (found[mid] < here) k = mid + 1;
      else end = mid;
    }
    let best = never;
    if (k < found.length) best = found[k] === here ? 0 : highest(here, found[k]);
    if (k && best) best = Math.min(best, highest(found[k - 1], here));
    return best < never ? best : -1;
  });
}

const [n, m, q] = data;
const dye = [0, ...data.slice(3, 3 + n)];
let at = 3 + n;
const joins = [], questions = [];
for (let i = 0; i < m; i++, at += 2) joins.push([data[at], data[at + 1]]);
for (let i = 0; i < q; i++, at += 2) questions.push([data[at], data[at + 1]]);
console.log(firstJoin(n, dye, joins, questions).join("\n"));
