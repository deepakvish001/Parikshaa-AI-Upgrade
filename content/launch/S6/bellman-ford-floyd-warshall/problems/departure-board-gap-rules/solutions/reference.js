const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rules[i] = [type, u, v, d]. Return the earliest minutes, or null if impossible.
function departureTimes(n, ready, last, rules) {
  const t = ready.slice();
  for (let round = 0; round <= n; round++) {
    let changed = false;
    for (const [kind, u, v, d] of rules) {
      const x = kind === 1 ? u - 1 : v - 1;
      const y = kind === 1 ? v - 1 : u - 1;
      const gap = kind === 1 ? d : -d;
      if (t[x] + gap > t[y]) {
        t[y] = t[x] + gap;
        changed = true;
        if (t[y] > last[y]) return null;
      }
    }
    if (!changed) return t;
  }
  return null;
}

const n = data[0], m = data[1];
const ready = data.slice(2, 2 + n);
const last = data.slice(2 + n, 2 + 2 * n);
const rules = [];
for (let i = 0; i < m; i++) rules.push(data.slice(2 + 2 * n + 4 * i, 6 + 2 * n + 4 * i));
const answer = departureTimes(n, ready, last, rules);
console.log(answer === null ? "NO" : answer.join(" "));
