const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the water of day i + 1. Return the smallest total damage.
function leastDamage(n, C, a) {
  const straight = (p, q) => {
    const days = q[0] - p[0];
    const extra = (q[1] - p[1]) % days;
    const small = (q[1] - p[1] - extra) / days;
    return (days - extra) * small * small + extra * (small + 1) * (small + 1);
  };
  let corner = [0, 0]; // the last bend that can no longer change
  const walls = [[corner], [corner]]; // hulls of the lower and the upper wall
  const start = [0, 0]; // where the corner stands in each list
  let damage = 0;
  let total = 0;
  for (let day = 1; day <= n; day++) {
    total += a[day - 1];
    const lowest = day === n ? total : Math.max(0, total - C);
    for (let side = 0; side < 2; side++) {
      const y = side === 0 ? lowest : total;
      const sign = side === 0 ? 1 : -1;
      const back = 1 - side;
      const mine = walls[side];
      const other = walls[back];
      while (mine.length - start[side] > 1) {
        const p = mine[mine.length - 2];
        const q = mine[mine.length - 1];
        if (sign * ((q[1] - p[1]) * (day - q[0]) - (y - q[1]) * (q[0] - p[0])) > 0) break;
        mine.pop();
      }
      if (mine.length - start[side] === 1) {
        while (other.length - start[back] > 1) {
          const t = other[start[back] + 1];
          if (sign * ((y - corner[1]) * (t[0] - corner[0]) - (t[1] - corner[1]) * (day - corner[0])) <= 0) break;
          damage += straight(corner, t);
          corner = t;
          start[back]++;
        }
        mine[mine.length - 1] = corner;
      }
      mine.push([day, y]);
    }
  }
  return damage + straight(corner, [n, total]);
}

const [n, C] = data;
console.log(leastDamage(n, C, data.slice(2, 2 + n)));
