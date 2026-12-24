const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// t[1..n] are start times in ms; rule i says before[i] finishes before after[i] begins.
function bootTime(n, t, before, after) {
  const follows = Array.from({ length: n + 1 }, () => []);
  const waits = new Int32Array(n + 1);
  for (let i = 0; i < before.length; i++) {
    follows[before[i]].push(after[i]);
    waits[after[i]]++;
  }
  const begin = new Array(n + 1).fill(0);
  const ready = [];
  for (let s = 1; s <= n; s++) if (waits[s] === 0) ready.push(s);
  let last = 0;
  for (let at = 0; at < ready.length; at++) {
    const s = ready[at];
    const finish = begin[s] + t[s];
    last = Math.max(last, finish);
    for (const b of follows[s]) {
      begin[b] = Math.max(begin[b], finish);
      if (--waits[b] === 0) ready.push(b);
    }
  }
  if (ready.length < n) return [-1, n - ready.length];
  return [last, 0];
}

const n = data[0];
const m = data[1];
const t = [0, ...data.slice(2, n + 2)];
const before = [];
const after = [];
for (let i = 0; i < m; i++) {
  before.push(data[n + 2 + 2 * i]);
  after.push(data[n + 3 + 2 * i]);
}
console.log(bootTime(n, t, before, after).join(" "));
