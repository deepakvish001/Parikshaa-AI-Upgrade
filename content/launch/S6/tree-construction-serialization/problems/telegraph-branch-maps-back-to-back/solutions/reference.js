const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [complete maps, zeros still needed].
function readMaps(signal) {
  let maps = 0;
  let need = 0;
  for (const x of signal) {
    if (need === 0) need = 1;
    need += x > 0 ? 1 : -1;
    if (need === 0) maps++;
  }
  return [maps, need];
}

console.log(readMaps(data.slice(1)).join(" "));
