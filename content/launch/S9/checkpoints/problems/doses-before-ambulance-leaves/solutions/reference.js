const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the latest minute to start mixing so that every dose is ready by minute D, or -1.
function latestStart(D, mix, rest) {
  const order = mix.map((_, i) => i).sort((a, b) => rest[b] - rest[a]);
  let busy = 0;
  let need = 0;
  for (const i of order) {
    busy += mix[i];
    need = Math.max(need, busy + rest[i]);
  }
  return D >= need ? D - need : -1;
}

const n = data[0];
console.log(latestStart(data[1], data.slice(2, 2 + n), data.slice(2 + n)));
