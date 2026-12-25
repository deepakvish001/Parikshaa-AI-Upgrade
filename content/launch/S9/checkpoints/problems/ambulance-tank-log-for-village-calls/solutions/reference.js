const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i] is the distance of call i. Return [fills, passed, left].
function tankLog(f, d) {
  let left = f;
  let fills = 0;
  let passed = 0;
  for (const far of d) {
    const need = 2 * far;
    if (need > f) {
      passed++;
    } else {
      if (need > left) {
        left = f;
        fills++;
      }
      left -= need;
    }
  }
  return [fills, passed, left];
}

console.log(tankLog(data[1], data.slice(2, 2 + data[0])).join(" "));
