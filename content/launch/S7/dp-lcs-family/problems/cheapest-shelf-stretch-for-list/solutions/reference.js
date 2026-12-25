const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// returns [smallest rent, first position], or [-1, 0]
function cheapestStretch(s, t, cost) {
  const n = s.length;
  const m = t.length;
  const start = new Int32Array(m + 1).fill(-1);
  const before = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) before[i + 1] = before[i] + cost[i];
  let best = -1;
  let first = 0;
  for (let i = 0; i < n; i++) {
    start[0] = i;
    for (let j = m; j >= 1; j--) if (t[j - 1] === s[i]) start[j] = start[j - 1];
    if (s[i] === t[m - 1] && start[m] >= 0) {
      const rent = before[i + 1] - before[start[m]];
      if (best < 0 || rent < best) {
        best = rent;
        first = start[m] + 1;
      }
    }
  }
  return [best, first];
}

console.log(cheapestStretch(data[0], data[1], data.slice(2).map(Number)).join(" "));
