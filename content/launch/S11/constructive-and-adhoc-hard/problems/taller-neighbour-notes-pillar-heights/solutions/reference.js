const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// b[i] is the taller neighbour of pillar i. Return the heights, or an empty array if no row matches.
function restoreHeights(b) {
  const n = b.length;
  const cap = new Array(n).fill(n);
  const seen = Array.from({ length: n + 1 }, () => []);
  const heights = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    if (i > 0) cap[i] = Math.min(cap[i], b[i - 1]);
    if (i + 1 < n) cap[i] = Math.min(cap[i], b[i + 1]);
    seen[b[i]].push(i);
  }
  for (let v = 1; v <= n; v++) {
    const at = seen[v];
    if (at.length === 0) continue;
    if (at.length > 2 || (at.length === 2 && at[1] - at[0] !== 2)) return [];
    let spot = -1;
    for (const i of [at[at.length - 1] - 1, at[0] + 1]) if (i >= 0 && i < n && cap[i] === v) spot = i;
    if (spot < 0) return [];
    heights[spot] = v;
  }
  const byCap = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n; i++) byCap[cap[i]].push(i);
  let value = 1;
  for (let limit = 1; limit <= n; limit++) {
    for (const i of byCap[limit]) {
      if (heights[i] !== 0) continue;
      while (seen[value].length > 0) value++;
      if (value > limit) return [];
      heights[i] = value++;
    }
  }
  return heights;
}

let at = 1;
const out = [];
for (let q = 0; q < data[0]; q++) {
  const n = data[at];
  const heights = restoreHeights(data.slice(at + 1, at + 1 + n));
  at += 1 + n;
  out.push(heights.length ? heights.join(" ") : "-1");
}
console.log(out.join("\n"));
