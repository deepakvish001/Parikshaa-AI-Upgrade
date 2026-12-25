const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const B = 320, T = 100000;

// events[j] = [type, a, b]. Return the answers of the questions.
function countFlashes(events) {
  const small = [];
  for (let p = 0; p <= B; p++) small.push(new Int32Array(p));
  const second = new Int32Array(T + 1);
  const lamps = [], out = [];
  for (const [kind, a, b] of events) {
    if (kind === 3) {
      let total = second[a];
      for (let p = 1; p <= B; p++) total += small[p][a % p];
      out.push(total);
      continue;
    }
    let p, r, step = 1;
    if (kind === 1) { p = a; r = b; lamps.push([p, r]); }
    else { [p, r] = lamps[a - 1]; step = -1; }
    if (p <= B) small[p][r] += step;
    else
      for (let s = r; s <= T; s += p) second[s] += step;
  }
  return out;
}

const events = [];
for (let j = 0; j < data[0]; j++) events.push(data.slice(1 + 3 * j, 4 + 3 * j));
console.log(countFlashes(events).join("\n"));
