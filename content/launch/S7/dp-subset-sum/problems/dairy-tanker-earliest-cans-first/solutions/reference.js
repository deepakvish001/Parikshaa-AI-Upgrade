const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the can numbers of the first set in dictionary order that totals t, or [].
function pickCans(n, t, v) {
  const can = [];
  for (let i = 0; i <= n; i++) can.push(new Uint8Array(t + 1));
  can[n][0] = 1;
  for (let i = n - 1; i >= 0; i--) {
    for (let s = 0; s <= t; s++) can[i][s] = can[i + 1][s] || (s >= v[i] && can[i + 1][s - v[i]]) ? 1 : 0;
  }
  if (!can[0][t]) return [];
  const chosen = [];
  let left = t;
  for (let i = 0; i < n; i++) {
    if (v[i] <= left && can[i + 1][left - v[i]]) {
      chosen.push(i + 1);
      left -= v[i];
    }
  }
  return chosen;
}

const chosen = pickCans(data[0], data[1], data.slice(2));
console.log(chosen.length ? chosen.length + "\n" + chosen.join(" ") : "-1");
