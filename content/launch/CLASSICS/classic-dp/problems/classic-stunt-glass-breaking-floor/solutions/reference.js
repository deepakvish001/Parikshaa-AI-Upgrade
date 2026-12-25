const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest drops that always find the breaking floor.
function fewestDrops(k, n) {
  if (k === 1) return n;
  const reach = new Array(k + 1).fill(0);
  let drops = 0;
  while (reach[k] < n) {
    drops++;
    for (let e = k; e >= 1; e--) reach[e] += reach[e - 1] + 1;
  }
  return drops;
}

console.log(fewestDrops(data[0], data[1]));
