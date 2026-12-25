const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// kinds holds [g, v, c]: size number from 1, rupees, how many. Return the largest earning.
function bestLoad(sizes, kinds, vans) {
  const z = sizes.length;
  const places = new Array(z).fill(0);
  for (let room of vans) {
    for (let g = z - 1; g >= 0; g--) {
      places[g] += Math.floor(room / sizes[g]);
      room %= sizes[g];
    }
  }
  const own = Array.from({ length: z }, () => []);
  for (const [g, v, c] of kinds) own[g - 1].push([v, c]);
  let total = 0;
  let bundles = []; // runs [value, how many] of the size at hand
  for (let g = 0; g < z; g++) {
    const runs = bundles.concat(own[g]).sort((x, y) => y[0] - x[0]);
    let free = places[g];
    const ratio = g + 1 < z ? sizes[g + 1] / sizes[g] : 1;
    bundles = [];
    let filled = 0; // the bundle that is not full yet
    let worth = 0;
    for (let [value, many] of runs) {
      const taken = Math.min(many, free);
      free -= taken;
      total += taken * value;
      many -= taken;
      if (filled > 0 && many > 0) {
        const part = Math.min(many, ratio - filled);
        filled += part;
        worth += part * value;
        many -= part;
        if (filled === ratio) {
          bundles.push([worth, 1]);
          filled = 0;
          worth = 0;
        }
      }
      if (many >= ratio) {
        bundles.push([value * ratio, Math.floor(many / ratio)]);
        many %= ratio;
      }
      if (many > 0) {
        filled = many;
        worth = many * value;
      }
    }
    if (filled > 0) bundles.push([worth, 1]);
  }
  return total;
}

const [z, n, m] = data;
const at = 3 + z;
const kinds = [];
for (let i = 0; i < n; i++) kinds.push([data[at + 3 * i], data[at + 3 * i + 1], data[at + 3 * i + 2]]);
console.log(bestLoad(data.slice(3, at), kinds, data.slice(at + 3 * n, at + 3 * n + m)));
