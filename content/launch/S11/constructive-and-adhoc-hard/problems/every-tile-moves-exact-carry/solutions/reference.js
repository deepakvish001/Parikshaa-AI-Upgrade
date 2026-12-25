const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// s holds '+' and '-'. Return p (1-based new places) with exactly S steps, or an empty array if none.
function carryTiles(s, S) {
  const n = s.length;
  if (s[0] !== "+" || s[n - 1] !== "-" || S % 2 !== 0) return [];
  const half = S / 2;
  const low = new Array(n);
  const high = new Array(n);
  const above = new Array(n + 1).fill(0);
  let plus = 0;
  let minus = 0;
  let lowSum = 0;
  let highSum = 0;
  for (const ch of s) if (ch === "-") minus++;
  for (let t = 0; t < n; t++) {
    low[t] = s[t] === "+" || (t + 1 < n && s[t + 1] === "-") ? 1 : 0;
    if (s[t] === "+") plus++;
    else minus--;
    high[t] = Math.min(plus, minus);
    lowSum += low[t];
    highSum += high[t];
    if (high[t] > 0) above[high[t] - 1]++;
  }
  if (half < lowSum || half > highSum) return [];
  for (let v = n - 1; v >= 0; v--) above[v] += above[v + 1];
  let total = lowSum;
  let size = 0;
  let level = 0;
  for (let t = 0; t < n; t++) if (high[t] > 0 && low[t] === 0) size++;
  while (total + size <= half && (level == 0 || size > 0)) {
    total += size;
    level++;
    size = above[level];
  }
  const f = low.map((v, t) => Math.max(v, Math.min(high[t], level)));
  const free = f.map((v, t) => high[t] > level && v === level);
  const wait = new Array(n).fill(0);
  const ready = [];
  for (let t = 0; t < n; t++) {
    if (!free[t]) continue;
    if (s[t] === "-" && t > 0 && free[t - 1]) wait[t]++;
    if (t + 1 < n && s[t + 1] === "+" && free[t + 1]) wait[t]++;
    if (wait[t] === 0) ready.push(t);
  }
  for (let extra = half - total; extra > 0; extra--) {
    const t = ready.pop();
    f[t]++;
    if (t + 1 < n && s[t + 1] === "-" && free[t + 1] && --wait[t + 1] === 0) ready.push(t + 1);
    if (t > 0 && s[t] === "+" && free[t - 1] && --wait[t - 1] === 0) ready.push(t - 1);
  }
  const p = new Array(n).fill(0);
  const openTiles = [];
  const openPlaces = [];
  let before = 0;
  for (let t = 0; t < n; t++) {
    const step = f[t] - before;
    if (s[t] === "+") {
      if (step === 0) p[openTiles.pop()] = t + 1;
      else openPlaces.push(t + 1);
      openTiles.push(t);
    } else {
      p[t] = openPlaces.pop();
      if (step < 0) p[openTiles.pop()] = t + 1;
      else openPlaces.push(t + 1);
    }
    before = f[t];
  }
  return p;
}

const out = [];
for (let q = 0; q < Number(data[0]); q++) {
  const p = carryTiles(data[1 + 2 * q], Number(data[2 + 2 * q]));
  out.push(p.length ? p.join(" ") : "-1");
}
console.log(out.join("\n"));
