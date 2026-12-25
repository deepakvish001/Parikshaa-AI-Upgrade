const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// s[i - 1] is the colour of stall i; each lane is [u, v]. Return the score, or -1.
function mostSameColour(n, s, lanes) {
  const go = Array.from({ length: n + 1 }, () => []);
  const waiting = new Int32Array(n + 1);
  for (const [u, v] of lanes) {
    go[u].push(v);
    waiting[v]++;
  }
  const seen = new Int32Array(26 * (n + 1));
  const order = [];
  for (let u = 1; u <= n; u++) if (waiting[u] === 0) order.push(u);
  let best = 0;
  for (let head = 0; head < order.length; head++) {
    const u = order[head];
    const colour = s.charCodeAt(u - 1) - 97;
    seen[26 * u + colour]++;
    best = Math.max(best, seen[26 * u + colour]);
    for (const v of go[u]) {
      for (let c = 0; c < 26; c++) seen[26 * v + c] = Math.max(seen[26 * v + c], seen[26 * u + c]);
      if (--waiting[v] === 0) order.push(v);
    }
  }
  return order.length === n ? best : -1;
}

const n = Number(data[0]);
const m = Number(data[1]);
const lanes = [];
for (let i = 0; i < m; i++) lanes.push([Number(data[3 + 2 * i]), Number(data[4 + 2 * i])]);
console.log(mostSameColour(n, data[2], lanes));
