const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[d] = [x, y, w]; inspectors[j] = [l, r, s, need]. Return the days (or -1).
function reachDays(n, events, inspectors) {
  const m = events.length;
  const q = inspectors.length;
  const one = new Float64Array(n + 2);
  const two = new Float64Array(n + 2);
  const point = (pos, u, v) => {
    for (; pos <= n; pos += pos & -pos) {
      one[pos] += u;
      two[pos] += v;
    }
  };
  const add = ([x, y, w]) => {
    point(x, w, w * (x - 1));
    point(y + 1, -w, -w * y);
  };
  const upto = (i) => {
    let u = 0;
    let v = 0;
    for (let pos = i; pos > 0; pos &= pos - 1) {
      u += one[pos];
      v += two[pos];
    }
    return u * i - v;
  };
  const joins = Array.from({ length: m + 1 }, () => []);
  inspectors.forEach((k, j) => joins[k[2]].push(j));
  const target = new Float64Array(q);
  for (let day = 1; day <= m; day++) {
    for (const j of joins[day]) target[j] = inspectors[j][3] + upto(inspectors[j][1]) - upto(inspectors[j][0] - 1);
    add(events[day - 1]);
  }
  const lo = inspectors.map((k) => k[2]);
  const hi = new Array(q).fill(m + 1);
  while (true) {
    const ask = Array.from({ length: m + 1 }, () => []);
    let active = false;
    for (let j = 0; j < q; j++) {
      if (lo[j] < hi[j]) {
        ask[(lo[j] + hi[j]) >> 1].push(j);
        active = true;
      }
    }
    if (!active) break;
    one.fill(0);
    two.fill(0);
    for (let day = 1; day <= m; day++) {
      add(events[day - 1]);
      for (const j of ask[day]) {
        if (upto(inspectors[j][1]) - upto(inspectors[j][0] - 1) >= target[j]) hi[j] = day;
        else lo[j] = day + 1;
      }
    }
  }
  return lo.map((d) => (d <= m ? d : -1));
}

const [n, m, q] = data;
const events = [];
for (let i = 0; i < m; i++) events.push(data.slice(3 + 3 * i, 6 + 3 * i));
const inspectors = [];
for (let j = 0; j < q; j++) inspectors.push(data.slice(3 + 3 * m + 4 * j, 7 + 3 * m + 4 * j));
console.log(reachDays(n, events, inspectors).join("\n"));
