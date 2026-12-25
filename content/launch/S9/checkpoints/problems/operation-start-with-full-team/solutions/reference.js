const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// role[i] is "S" or "A"; slot i covers minutes l[i] up to, not including, r[i].
function earliestStart(n, p, q, d, role, l, r) {
  const events = [];
  for (let i = 0; i < n; i++) {
    const s = role[i] === "S" ? 1 : 0, a = 1 - s;
    events.push([l[i], s, a], [r[i], -s, -a]);
  }
  events.sort((x, y) => x[0] - y[0]);
  let surgeons = 0, others = 0, since = -1, i = 0;
  while (i < events.length) {
    const now = events[i][0];
    while (i < events.length && events[i][0] === now) {
      surgeons += events[i][1];
      others += events[i][2];
      i++;
    }
    const ok = surgeons >= p && others >= q;
    if (ok && since < 0) {
      since = now;
    } else if (!ok && since >= 0) {
      if (now - since >= d) return since;
      since = -1;
    }
  }
  return -1;
}

const [n, p, q, d] = data.slice(0, 4).map(Number);
const role = [], l = [], r = [];
for (let i = 0; i < n; i++) {
  role.push(data[4 + 3 * i]);
  l.push(Number(data[5 + 3 * i]));
  r.push(Number(data[6 + 3 * i]));
}
console.log(earliestStart(n, p, q, d, role, l, r));
