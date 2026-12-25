const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function loudestSecond(n, T, p) {
  const have = new Int32Array(T + 1);
  const loud = new Int32Array(T + 1);
  for (const q of p) if (q <= T) have[q]++;
  for (let q = 1; q <= T; q++) {
    if (have[q] === 0) continue;
    for (let s = q; s <= T; s += q) loud[s] += have[q];
  }
  let best = 1;
  for (let s = 2; s <= T; s++) if (loud[s] > loud[best]) best = s;
  return [best, loud[best]];
}

console.log(loudestSecond(data[0], data[1], data.slice(2)).join(" "));
