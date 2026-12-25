const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// A stop is [a, b, kind number from 1]. Return the number of different minutes.
function doorMinutes(d, T, kinds, stops) {
  const words = (T >> 5) + 1;
  const tail = -1 >>> (31 - (T & 31));
  const shut = kinds.map((doors) => {
    const mask = new Uint32Array(words);
    for (let x = 0; x <= T; x++) {
      if (doors[x % doors.length] === "X") mask[x >> 5] |= 1 << (x & 31);
    }
    return mask;
  });
  const orShifted = (from, to, by) => {
    const w = by >> 5, b = by & 31;
    if (w >= words) return;
    if (b === 0) {
      for (let i = w; i < words; i++) to[i] |= from[i - w];
      return;
    }
    to[w] |= from[0] << b;
    for (let i = w + 1; i < words; i++) to[i] |= (from[i - w] << b) | (from[i - w - 1] >>> (32 - b));
  };
  let now = new Uint32Array(words), after = new Uint32Array(words);
  for (let x = 0; x <= d; x++) now[x >> 5] |= 1 << (x & 31);
  for (const [a, b, k] of stops) {
    after.fill(0);
    orShifted(now, after, a);
    orShifted(now, after, b);
    after[words - 1] &= tail;
    const wall = shut[k - 1];
    let carry = 0;
    for (let i = 0; i < words; i++) {
      const w = wall[i], come = after[i];
      const sum = ((come & w) >>> 0) + w + carry;
      carry = sum > 0xffffffff ? 1 : 0;
      after[i] = (come | sum) & ~w;
    }
    after[words - 1] &= tail;
    [now, after] = [after, now];
  }
  let minutes = 0;
  for (let x = 0; x <= T; x++) minutes += (now[x >> 5] >>> (x & 31)) & 1;
  return minutes;
}

const [n, p, d, T] = data.slice(0, 4).map(Number);
const kinds = data.slice(4, 4 + p);
const nums = data.slice(4 + p).map(Number);
const stops = [];
for (let i = 0; i < n; i++) stops.push([nums[3 * i], nums[3 * i + 1], nums[3 * i + 2]]);
console.log(doorMinutes(d, T, kinds, stops));
