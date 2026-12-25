const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] volunteers and b[i] shirts of size i + 1. Return the most who get a shirt.
function mostDressed(k, a, b) {
  let total = 0;
  let waiting = 0;
  for (let i = 0; i < k; i++) {
    const older = Math.min(waiting, b[i]);
    const own = Math.min(a[i], b[i] - older);
    total += older + own;
    waiting = a[i] - own;
  }
  return total;
}

const k = data[0];
console.log(mostDressed(k, data.slice(1, k + 1), data.slice(k + 1, 2 * k + 1)));
