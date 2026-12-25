const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the last house that gets its full number, or 0. All values here are below 2^53.
function lastPainted(first, tiles) {
  let house = first, end = 1, digits = 0;
  while (end <= first) { end *= 10; digits++; }
  while (true) {
    const here = end - house;
    const take = Math.min(here, Math.floor(tiles / digits));
    house += take;
    tiles -= take * digits;
    if (take < here) break;
    digits++;
    end *= 10;
  }
  return house > first ? house - 1 : 0;
}

console.log(String(lastPainted(data[0], data[1])));
