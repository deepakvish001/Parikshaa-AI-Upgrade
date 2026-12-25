const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A jeep is {x, y, legs} with legs [t, vx, vy]. Return the total time within reach.
function talkTime(reach, first, second) {
  const a = first.legs;
  const b = second.legs;
  let px = second.x - first.x;
  let py = second.y - first.y;
  let i = 0;
  let j = 0;
  let leftA = a[0][0];
  let leftB = b[0][0];
  let total = 0;
  while (i < a.length || j < b.length) {
    const step = Math.min(i < a.length ? leftA : 1e9, j < b.length ? leftB : 1e9);
    const vx = (j < b.length ? b[j][1] : 0) - (i < a.length ? a[i][1] : 0);
    const vy = (j < b.length ? b[j][2] : 0) - (i < a.length ? a[i][2] : 0);
    const speed = vx * vx + vy * vy;
    if (speed === 0) {
      if (px * px + py * py <= reach * reach) total += step;
    } else {
      const cross = px * vy - py * vx;
      const room = speed * reach * reach - cross * cross;
      if (room > 0) {
        const middle = -(px * vx + py * vy);
        const root = Math.sqrt(room);
        const low = Math.max(0, (middle - root) / speed);
        const high = Math.min(step, (middle + root) / speed);
        total += Math.max(0, high - low);
      }
    }
    px += vx * step;
    py += vy * step;
    if (i < a.length) {
      leftA -= step;
      if (leftA === 0) {
        i++;
        leftA = i < a.length ? a[i][0] : 0;
      }
    }
    if (j < b.length) {
      leftB -= step;
      if (leftB === 0) {
        j++;
        leftB = j < b.length ? b[j][0] : 0;
      }
    }
  }
  return total;
}

let at = 1;
const jeeps = [];
for (let s = 0; s < 2; s++) {
  const x = data[at];
  const y = data[at + 1];
  const count = data[at + 2];
  at += 3;
  const legs = [];
  for (let i = 0; i < count; i++, at += 3) legs.push([data[at], data[at + 1], data[at + 2]]);
  jeeps.push({ x, y, legs });
}
console.log(talkTime(data[0], jeeps[0], jeeps[1]).toFixed(6));
