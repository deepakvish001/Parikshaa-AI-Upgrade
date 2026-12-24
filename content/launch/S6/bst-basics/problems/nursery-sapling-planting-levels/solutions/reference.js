const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the level of each sapling, 0 for a repeat.
function plantLevels(n, tags) {
  const left = new Array(n).fill(-1), right = new Array(n).fill(-1), levels = [];
  for (let i = 0; i < n; i++) {
    const t = tags[i];
    let level = 1;
    if (i > 0) {
      let node = 0;
      while (true) {
        if (tags[node] === t) {
          level = 0;
          break;
        }
        const side = t < tags[node] ? left : right;
        level++;
        if (side[node] === -1) {
          side[node] = i;
          break;
        }
        node = side[node];
      }
    }
    levels.push(level);
  }
  return levels;
}

console.log(plantLevels(data[0], data.slice(1)).join(" "));
