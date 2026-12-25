const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// val and after use dancers 1..n. Return the numbers of the new ring from start.
function joinRing(n, val, after, start, x) {
  const ring = [];
  let node = start;
  for (let i = 0; i < n; i++) {
    ring.push(val[node]);
    node = after[node];
  }
  let place = 1;
  for (let i = 0; i < n; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % n];
    if ((a <= x && x <= b) || (a > b && (x >= a || x <= b))) {
      place = i + 1;
      break;
    }
  }
  ring.splice(place, 0, x);
  return ring;
}

const [n, start, x] = data;
const val = [0, ...data.slice(3, 3 + n)];
const after = [0, ...data.slice(3 + n, 3 + 2 * n)];
console.log(joinRing(n, val, after, start, x).join(" "));
