// Strengths stay below 10^9 (a winner only loses strength), so plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const k = Number(data[0]);
const n = 1 << k;
const s = new Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) s[i] = Number(data[i]);
const beats = (a, b) => s[a] > s[b] || (s[a] === s[b] && a > b);
let alive = [];
for (let i = 1; i <= n; i++) alive.push(i);
const rounds = [];
while (alive.length > 1) {
  const nxt = [];
  for (let i = 0; i < alive.length; i += 2) {
    const a = alive[i], b = alive[i + 1];
    const w = beats(a, b) ? a : b;
    const l = w === a ? b : a;
    s[w] -= Math.floor(s[l] / 2);
    nxt.push(w);
  }
  alive = nxt;
  rounds.push(alive.join(" "));
}
const out = [`${alive[0]} ${s[alive[0]]}`, ...rounds];
process.stdout.write(out.join("\n") + "\n");
