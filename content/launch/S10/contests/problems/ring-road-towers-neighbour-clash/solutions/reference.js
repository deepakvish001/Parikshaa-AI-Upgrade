const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// c[i] is the channel of tower i + 1; the last tower is next to the first.
function minRetunes(c) {
  const n = c.length;
  let start = -1;
  for (let i = 0; i < n; i++) {
    if (c[i] !== c[(i + n - 1) % n]) {
      start = i;
      break;
    }
  }
  if (start < 0) return n === 1 ? 0 : Math.floor((n + 1) / 2);
  let total = 0;
  let length = 0;
  for (let k = 0; k < n; k++) {
    const i = (start + k) % n;
    length++;
    if (c[(i + 1) % n] !== c[i]) {
      total += length >> 1;
      length = 0;
    }
  }
  return total;
}

console.log(minRetunes(data.slice(1)));
