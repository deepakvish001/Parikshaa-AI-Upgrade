const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs is a list of [u, v]. Return the smallest difference, or -1.
function bestBalance(n, pairs) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of pairs) {
    near[u].push(v);
    near[v].push(u);
  }
  const side = new Int8Array(n + 1);
  const times = new Int32Array(n + 1);
  for (let start = 1; start <= n; start++) {
    if (side[start]) continue;
    side[start] = 1;
    const group = [start];
    let lean = 0;
    for (let at = 0; at < group.length; at++) {
      const x = group[at];
      lean += side[x];
      for (const w of near[x]) {
        if (!side[w]) {
          side[w] = -side[x];
          group.push(w);
        } else if (side[w] === side[x]) {
          return -1;
        }
      }
    }
    times[Math.abs(lean)]++;
  }
  const reach = new Uint8Array(n + 1);
  reach[0] = 1;
  let total = 0;
  for (let value = 1; value <= n; value++) {
    let left = times[value];
    for (let pack = 1; left > 0; pack *= 2) {
      const take = Math.min(pack, left);
      const item = take * value;
      total += item;
      for (let s = total; s >= item; s--) reach[s] |= reach[s - item];
      left -= take;
    }
  }
  let x = total >> 1;
  while (!reach[x]) x--;
  return total - 2 * x;
}

const [n, m] = data;
const pairs = [];
for (let i = 0; i < m; i++) pairs.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(bestBalance(n, pairs));
