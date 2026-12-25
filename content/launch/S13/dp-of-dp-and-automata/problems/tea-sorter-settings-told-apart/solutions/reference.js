const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lamp[s] is 0 or 1; go[s][j] is the next setting (all from 0). Return [sum, never].
function tellApart(n, m, lamp, go) {
  const side = Math.max(n, 2);
  const id = new Int32Array(side * side), stamp = new Int32Array(side * side);
  let group = Int32Array.from(lamp);
  const together = [];
  let clock = 0;
  while (true) {
    const members = new Int32Array(side);
    for (const g of group) members[g]++;
    let pairs = 0;
    for (const k of members) pairs += (k * (k - 1)) / 2;
    if (together.length && together[together.length - 1] === pairs) break;
    together.push(pairs);
    const fresh = group.slice();
    for (let j = 0; j < m; j++) {
      clock++;
      let used = 0;
      for (let s = 0; s < n; s++) {
        const key = fresh[s] * side + group[go[s][j]];
        if (stamp[key] !== clock) {
          stamp[key] = clock;
          id[key] = used++;
        }
        fresh[s] = id[key];
      }
    }
    group = fresh;
  }
  const never = together[together.length - 1];
  let sum = 0;
  for (const pairs of together) sum += pairs - never;
  return [sum, never];
}

const n = data[0], m = data[1];
const lamp = data.slice(2, 2 + n);
const go = [];
for (let s = 0; s < n; s++) go.push(data.slice(2 + n + m * s, 2 + n + m * s + m).map((x) => x - 1));
console.log(tellApart(n, m, lamp, go).join(" "));
