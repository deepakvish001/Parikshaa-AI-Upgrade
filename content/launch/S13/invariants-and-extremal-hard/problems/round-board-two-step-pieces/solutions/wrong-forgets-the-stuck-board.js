const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// s and t have the letters 0 and 1. Return the fewest slides, or -1.
function fewestSlides(s, t) {
  if (s === t) return 0;
  const n = s.length;
  const p = [], q = [];
  for (let i = 0; i < n; i++) {
    if (s[i] === "1") p.push(i);
    if (t[i] === "1") q.push(i);
  }
  const m = p.length;
  if (m !== q.length) return -1;
  let free = false;
  for (let k = 0; k < m; k++) {
    const gap = k + 1 < m ? p[k + 1] - p[k] : p[0] + n - p[k];
    if (gap >= 3) free = true;
  }
  if (!free && m === n) return -1;
  // piece k goes to goal k + r, where goal j + m is goal j one round later
  const goal = (j) => {
    const round = Math.floor(j / m);
    return q[j - round * m] + round * n;
  };
  const fail = new Int32Array(m);
  for (let i = 1, k = 0; i < m; i++) {
    while (k && (p[i] - p[k]) % 2 !== 0) k = fail[k - 1];
    if ((p[i] - p[k]) % 2 === 0) k++;
    fail[i] = k;
  }
  const fits = new Uint8Array(2 * m);
  let any = false;
  for (let i = 0, k = 0; i < 3 * m - 1; i++) {
    const v = goal(i) % 2;
    while (k && (k === m || v !== p[k] % 2)) k = fail[k - 1];
    if (v === p[k] % 2) k++;
    if (k === m) {
      fits[i - m + 1] = 1;
      any = true;
      if (m === 1) k = 0;
    }
  }
  if (!any) return -1;
  const border = new Int32Array(n);
  let diff = 0;
  for (let i = 0; i < n; i++) {
    diff += (s[i] === "1" ? 1 : 0) - (t[i] === "1" ? 1 : 0);
    border[i] = diff;
  }
  border.sort();
  const middle = -border[n >> 1];
  let best = -1;
  for (const step of [1, -1]) {
    let r = middle;
    while (!fits[((r % (2 * m)) + 2 * m) % (2 * m)]) r += step;
    let cost = 0;
    for (let k = 0; k < m; k++) cost += Math.abs(p[k] - goal(k + r));
    cost /= 2;
    if (best < 0 || cost < best) best = cost;
  }
  return best;
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) out.push(fewestSlides(data[1 + 2 * i], data[2 + 2 * i]));
console.log(out.join("\n"));
