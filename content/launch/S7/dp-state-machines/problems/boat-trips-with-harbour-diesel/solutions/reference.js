const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestEarning(n, diesel, catches) {
  let harbour = 0, sea = -1e12;
  for (let i = 0; i < n; i++) {
    [harbour, sea] = [Math.max(harbour, sea), Math.max(sea, harbour - diesel) + catches[i]];
  }
  return Math.max(harbour, sea);
}

console.log(bestEarning(data[0], data[1], data.slice(2)));
