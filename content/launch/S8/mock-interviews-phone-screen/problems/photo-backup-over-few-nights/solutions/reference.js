const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// size is in recording order; at most L videos a night, d nights. Return the cap or -1.
function smallestCap(n, d, L, size) {
  if (n > d * L) return -1;
  let low = 0;
  let high = 0;
  for (const s of size) {
    low = Math.max(low, s);
    high += s;
  }
  while (low < high) {
    const cap = Math.floor((low + high) / 2);
    let nights = 1;
    let used = 0;
    let files = 0;
    for (const s of size) {
      if (used + s > cap || files === L) {
        nights++;
        used = 0;
        files = 0;
      }
      used += s;
      files++;
    }
    if (nights <= d) high = cap;
    else low = cap + 1;
  }
  return low;
}

console.log(String(smallestCap(data[0], data[1], data[2], data.slice(3))));
