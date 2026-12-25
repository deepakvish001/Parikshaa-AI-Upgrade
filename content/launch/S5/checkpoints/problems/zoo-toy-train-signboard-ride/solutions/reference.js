const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// nxt[i] and star[i] belong to enclosure i (index 0 is unused). Return the total stars.
function rideStars(start, k, nxt, star) {
  const when = new Int32Array(nxt.length).fill(-1);
  const before = [0];
  let at = start;
  while (at !== 0 && when[at] < 0 && before.length - 1 < k) {
    when[at] = before.length - 1;
    before.push(before[before.length - 1] + star[at]);
    at = nxt[at];
  }
  const done = before.length - 1;
  if (at === 0 || done === k) return before[done];
  const first = when[at];
  const size = done - first;
  const loops = Math.floor((k - first) / size);
  const rest = (k - first) % size;
  return before[first] + loops * (before[done] - before[first]) + before[first + rest] - before[first];
}

const n = data[0];
const nxt = [0, ...data.slice(3, 3 + n)];
const star = [0, ...data.slice(3 + n, 3 + 2 * n)];
console.log(String(rideStars(data[1], data[2], nxt, star)));
