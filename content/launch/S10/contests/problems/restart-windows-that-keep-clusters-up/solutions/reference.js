const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// clusters holds [s, h] pairs. Return the number of windows, or -1.
function restartWindows(k, clusters) {
  let total = 0;
  let need = 0;
  for (const [size, keep] of clusters) {
    const room = size - keep;
    if (room === 0) return -1;
    total += size;
    need = Math.max(need, Math.ceil(size / room));
  }
  return Math.max(need, Math.ceil(total / k));
}

const clusters = [];
for (let i = 0; i < data[0]; i++) clusters.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(restartWindows(data[1], clusters));
