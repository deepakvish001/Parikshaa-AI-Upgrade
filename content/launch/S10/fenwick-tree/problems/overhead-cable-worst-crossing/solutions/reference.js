const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cables[i] = [a, b] with a < b <= 1000000. Return [cable, crossings, remaining pairs].
function worstCable(n, cables) {
  const size = 1000000;
  const cross = new Array(n).fill(0);
  const side = (ends) => {
    const tree = new Int32Array(size + 1);
    const order = ends.map((_, i) => i).sort((x, y) => ends[y][1] - ends[x][1]);
    for (let start = 0, stop = 0; start < n; start = stop) {
      while (stop < n && ends[order[stop]][1] === ends[order[start]][1]) stop++;
      for (let k = start; k < stop; k++) {
        const i = order[k];
        let inside = 0;
        for (let j = ends[i][1] - 1; j; j &= j - 1) inside += tree[j];
        for (let j = ends[i][0]; j; j &= j - 1) inside -= tree[j];
        cross[i] += inside;
      }
      for (let k = start; k < stop; k++)
        for (let j = ends[order[k]][0]; j <= size; j += j & -j) tree[j]++;
    }
  };
  side(cables);
  side(cables.map(([a, b]) => [size + 1 - b, size + 1 - a]));
  let best = 0, total = 0;
  for (let i = 0; i < n; i++) {
    total += cross[i];
    if (cross[i] > cross[best]) best = i;
  }
  return [best + 1, cross[best], total / 2 - cross[best]];
}

const n = data[0];
const cables = [];
for (let i = 0; i < n; i++) cables.push([data[2 * i + 1], data[2 * i + 2]]);
console.log(worstCable(n, cables).join(" "));
