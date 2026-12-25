const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads[j] = [u, v, w] in opening order; clues[i] = [a, b, c]. Return one t for each clue.
function earliestRoad(n, roads, clues) {
  const never = roads.length + 1;
  const parent = new Int32Array(n + 1).map((_, v) => v);
  const joined = new Int32Array(n + 1).fill(never);
  const step = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1);
  const vec = new Int32Array(30 * (n + 1)), stamp = new Int32Array(30 * (n + 1));
  const add = (g, z, t) => {
    for (let bit = 29; bit >= 0; bit--) {
      if (!((z >> bit) & 1)) continue;
      if (vec[30 * g + bit] === 0) {
        vec[30 * g + bit] = z;
        stamp[30 * g + bit] = t;
        return;
      }
      z ^= vec[30 * g + bit];
    }
  };
  roads.forEach(([u, v, w], j) => {
    const t = j + 1;
    let x = u, y = v, z = w;
    while (parent[x] !== x) {
      z ^= step[x];
      x = parent[x];
    }
    while (parent[y] !== y) {
      z ^= step[y];
      y = parent[y];
    }
    if (x === y) {
      add(x, z, t);
      return;
    }
    if (size[x] > size[y]) [x, y] = [y, x];
    parent[x] = y;
    joined[x] = t;
    step[x] = z;
    size[y] += size[x];
    for (let bit = 0; bit < 30; bit++) if (vec[30 * x + bit]) add(y, vec[30 * x + bit], t);
  });
  return clues.map(([a, b, c]) => {
    let x = a, y = b, z = c, since = 0;
    while (x !== y) {
      if (joined[x] > joined[y]) [x, y] = [y, x];
      if (joined[x] === never) return -1;
      since = joined[x];
      z ^= step[x];
      x = parent[x];
    }
    while (true) {
      let rest = z, when = since;
      for (let bit = 29; bit >= 0; bit--) {
        if (!((rest >> bit) & 1)) continue;
        if (vec[30 * x + bit] === 0) break;
        rest ^= vec[30 * x + bit];
        when = Math.max(when, stamp[30 * x + bit]);
      }
      if (rest === 0 && when < joined[x]) return when;
      if (joined[x] === never) return -1;
      since = joined[x];
      x = parent[x];
    }
  });
}

const [n, m, q] = data;
const split = 3 + 3 * m;
const roads = [];
for (let i = 3; i < split; i += 3) roads.push(data.slice(i, i + 3));
const clues = [];
for (let i = 0; i < q; i++) clues.push(data.slice(split + 3 * i, split + 3 * i + 3));
console.log(earliestRoad(n, roads, clues).join("\n"));
