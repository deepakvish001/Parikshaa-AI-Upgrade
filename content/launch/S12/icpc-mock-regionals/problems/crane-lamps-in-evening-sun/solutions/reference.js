const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// x, h: the cranes from west to east. p[k], d[k]: moment k. Return the counts.
function sunlitLamps(x, h, p, d) {
  const st = [];
  const limits = [];
  let always = 0;
  for (let j = 0; j < x.length; j++) {
    while (st.length >= 2) {
      const a = st[st.length - 2], b = st[st.length - 1];
      if (BigInt(h[a] - h[j]) * BigInt(x[j] - x[b]) < BigInt(h[b] - h[j]) * BigInt(x[j] - x[a])) break;
      st.pop();
    }
    let rise = -1, run = 1;
    if (st.length) {
      rise = h[st[st.length - 1]] - h[j];
      run = x[j] - x[st[st.length - 1]];
    }
    if (rise < 0) always++;
    else limits.push([BigInt(rise), BigInt(run)]);
    st.push(j);
  }
  limits.sort((s, t) => {
    const left = s[0] * t[1], right = t[0] * s[1];
    return left < right ? -1 : left > right ? 1 : 0;
  });
  return p.map((value, k) => {
    const up = BigInt(value), along = BigInt(d[k]);
    let low = 0, high = limits.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (limits[mid][0] * along < up * limits[mid][1]) low = mid + 1;
      else high = mid;
    }
    return always + low;
  });
}

const n = data[0], q = data[1];
const x = [], h = [], p = [], d = [];
for (let i = 0; i < n; i++) {
  x.push(data[2 + 2 * i]);
  h.push(data[3 + 2 * i]);
}
for (let k = 0; k < q; k++) {
  p.push(data[2 + 2 * n + 2 * k]);
  d.push(data[3 + 2 * n + 2 * k]);
}
console.log(sunlitLamps(x, h, p, d).join(" "));
