const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// home and vehicle are arrays of [p, d]. Return the earliest minute, or -1.
function earliestClose(s, home, vehicle) {
  home.sort((a, b) => a[1] - b[1]);
  vehicle.sort((a, b) => a[1] - b[1]);
  const n = home.length;
  const m = vehicle.length;
  let h = new Array(m + 1).fill(Infinity);
  let v = new Array(m + 1).fill(Infinity);
  let best = Infinity;
  for (let i = 0; i <= n; i++) {
    const nh = new Array(m + 1).fill(Infinity);
    const nv = new Array(m + 1).fill(Infinity);
    if (i > 0) {
      for (let j = 0; j <= m; j++) {
        let t = Math.min(h[j], v[j] + s) + home[i - 1][0];
        if (i === 1 && j === 0) t = home[0][0];
        if (t <= home[i - 1][1]) nh[j] = t;
      }
    }
    for (let j = 1; j <= m; j++) {
      let t = Math.min(nv[j - 1], nh[j - 1] + s) + vehicle[j - 1][0];
      if (i === 0 && j === 1) t = vehicle[0][0];
      if (t <= vehicle[j - 1][1]) nv[j] = t;
    }
    h = nh;
    v = nv;
    best = Math.min(h[m], v[m]);
  }
  return best < Infinity ? best : -1;
}

const n = data[0];
const m = data[1];
const files = [];
for (let i = 0; i < n + m; i++) files.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(String(earliestClose(data[2], files.slice(0, n), files.slice(n))));
