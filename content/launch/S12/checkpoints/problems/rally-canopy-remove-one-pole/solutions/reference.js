const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// x[i], h[i] describe pole i+1. Return [pole number, twice the area].
function removePole(x, h) {
  const n = x.length;
  const add = (st, i) => {
    while (st.length > 1) {
      const p = st[st.length - 2], q = st[st.length - 1];
      if ((x[q] - x[p]) * (h[i] - h[p]) - (h[q] - h[p]) * (x[i] - x[p]) < 0) break;
      st.pop();
    }
    st.push(i);
  };
  const edge = (p, q) => (x[q] - x[p]) * (h[p] + h[q]);
  const wall = (st) => {
    let s = 0;
    for (let i = 1; i < st.length; i++) s += edge(st[i - 1], st[i]);
    return s;
  };
  const hull = [];
  for (let i = 0; i < n; i++) add(hull, i);
  const total = wall(hull);
  const corner = new Set(hull);
  let best = Infinity, pole = 0;
  for (let i = 1; i < n - 1; i++)
    if (!corner.has(i)) {
      best = total;
      pole = i + 1;
      break;
    }
  for (let c = 1; c + 1 < hull.length; c++) {
    const left = hull[c - 1], gone = hull[c], right = hull[c + 1];
    const part = [left];
    for (let i = left + 1; i <= right; i++) if (i !== gone) add(part, i);
    const value = total - edge(left, gone) - edge(gone, right) + wall(part);
    if (value < best || (value === best && gone + 1 < pole)) {
      best = value;
      pole = gone + 1;
    }
  }
  return [pole, best];
}

const x = [], h = [];
for (let i = 0; i < data[0]; i++) {
  x.push(data[1 + 2 * i]);
  h.push(data[2 + 2 * i]);
}
console.log(removePole(x, h).join(" "));
