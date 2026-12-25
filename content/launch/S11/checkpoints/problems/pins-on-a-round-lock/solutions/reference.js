const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// pins[i] is 'U' or 'D', clockwise on a circle. Return the fewest taps, or -1.
function fewestTaps(n, k, pins) {
  if (k === 2) {
    if (n % 2 === 1) return -1;
    let off = 0;
    for (let i = 0; i < n; i++) if ((pins[i] === "U") !== (i % 2 === 0)) off++;
    return Math.min(off, n - off);
  }
  let start = -1;
  for (let i = 0; i < n; i++) {
    if (pins[i] !== pins[(i + n - 1) % n]) {
      start = i;
      break;
    }
  }
  if (start < 0) return Math.floor((n + k - 1) / k);
  let taps = 0;
  let length = 0;
  for (let step = 0; step < n; step++) {
    const i = (start + step) % n;
    length++;
    if (pins[(i + 1) % n] !== pins[i]) {
      taps += Math.floor(length / k);
      length = 0;
    }
  }
  return taps;
}

console.log(String(fewestTaps(Number(data[0]), Number(data[1]), data[2])));
