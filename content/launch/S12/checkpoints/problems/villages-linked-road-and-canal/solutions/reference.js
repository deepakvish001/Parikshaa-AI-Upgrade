const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// links has [t, u, v] for each day. Return the number of twin pairs after each day.
function linkedPairs(n, links) {
  const label = [0, 1].map(() => Array.from({ length: n + 1 }, (_, v) => v));
  const members = [0, 1].map(() => Array.from({ length: n + 1 }, (_, v) => [v]));
  const base = n + 1;
  const count = new Map();
  for (let v = 1; v <= n; v++) count.set(v * base + v, 1);
  let total = 0;
  const out = [];
  for (const [t, u, v] of links) {
    const side = t - 1;
    let a = label[side][u], b = label[side][v];
    if (a !== b) {
      const group = members[side];
      if (group[a].length < group[b].length) [a, b] = [b, a];
      for (const x of group[b]) {
        const old = label[0][x] * base + label[1][x];
        const left = count.get(old) - 1;
        if (left) count.set(old, left);
        else count.delete(old);
        total -= left;
        label[side][x] = a;
        const key = label[0][x] * base + label[1][x];
        const have = count.get(key) || 0;
        total += have;
        count.set(key, have + 1);
        group[a].push(x);
      }
      group[b] = [];
    }
    out.push(total);
  }
  return out;
}

const links = [];
for (let i = 0; i < data[1]; i++) links.push([data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]]);
console.log(linkedPairs(data[0], links).join("\n"));
