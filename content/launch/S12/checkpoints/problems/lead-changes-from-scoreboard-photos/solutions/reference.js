const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// most lead changes from margin d, when the last leader is last (1 or -1), with up and down ballots left
function swings(d, last, up, down) {
  const other = -last;
  const need = Math.abs(d + last);
  const have = other === 1 ? up : down;
  if (have < need) return 0;
  const first = Math.floor((have - need) / 2);
  const second = Math.floor((other === 1 ? down : up) / 2);
  return 1 + (second <= first ? 2 * second : 2 * first + 1);
}

// a[i], b[i] are the votes in photo i. Return the most lead changes, or -1.
function maxLeadChanges(a, b) {
  const photos = a.map((v, i) => [v, b[i]]).sort((s, t) => s[0] + s[1] - t[0] - t[1] || s[0] - t[0]);
  let x = 0;
  let y = 0;
  let best = [-1, 0, -1];
  for (const [p, q] of photos) {
    const up = p - x;
    const down = q - y;
    if (up < 0 || down < 0) return -1;
    if (up + down === 0) continue;
    const next = [-1, -1, -1];
    const relax = (margin, leader, u, v, c) => {
      const k = swings(margin, leader, u, v);
      let end = k % 2 === 0 ? leader : -leader;
      if (p !== q) end = p > q ? 1 : -1;
      next[end + 1] = Math.max(next[end + 1], c + k);
    };
    for (let last = -1; last <= 1; last++) {
      const count = best[last + 1];
      if (count < 0) continue;
      if (last !== 0) {
        relax(x - y, last, up, down, count);
      } else {
        if (up > 0) relax(1, 1, up - 1, down, count);
        if (down > 0) relax(-1, -1, up, down - 1, count);
      }
    }
    best = next;
    x = p;
    y = q;
  }
  return Math.max(...best);
}

const n = data[0];
const a = [];
const b = [];
for (let i = 0; i < n; i++) {
  a.push(data[1 + 2 * i]);
  b.push(data[2 + 2 * i]);
}
console.log(String(maxLeadChanges(a, b)));
