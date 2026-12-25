const lines = require("fs").readFileSync(0, "utf8").split("\n");
const T = 100000;
const B = 300;

// events[i] is [1, p, s, d], [2, j] or [3, t]. Return the answers of type 3.
function goldCounts(events) {
  const table = new Int32Array((B * (B + 1)) / 2 + 1);
  const step = new Int32Array(T + 1);
  const block = new Int32Array((T >> 9) + 1);
  const stands = [];
  const out = [];
  const change = (p, s, d, by) => {
    if (p <= B) {
      const first = (p * (p - 1)) / 2;
      for (let c = s; c < s + d; c++) table[first + c] += by;
      return;
    }
    for (let start = s; start <= T; start += p) {
      step[start] += by;
      block[start >> 9] += by;
      const end = start + d;
      if (end <= T) {
        step[end] -= by;
        block[end >> 9] -= by;
      }
    }
  };
  for (const ev of events) {
    if (ev[0] === 1) {
      stands.push(ev);
      change(ev[1], ev[2], ev[3], 1);
    } else if (ev[0] === 2) {
      const st = stands[ev[1] - 1];
      change(st[1], st[2], st[3], -1);
    } else {
      const t = ev[1];
      let gold = 0;
      for (let i = 0; i < t >> 9; i++) gold += block[i];
      for (let i = (t >> 9) << 9; i <= t; i++) gold += step[i];
      for (let p = 1; p <= B; p++) gold += table[(p * (p - 1)) / 2 + (t % p)];
      out.push(gold);
    }
  }
  return out;
}

const e = Number(lines[0]);
const events = [];
for (let i = 1; i <= e; i++) events.push(lines[i].split(" ").map(Number));
console.log(goldCounts(events).join("\n"));
