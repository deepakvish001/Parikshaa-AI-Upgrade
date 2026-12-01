// The total is at most 10^14, below 2^53, so plain numbers stay exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const q = data[0];
let pos = 1;
let day = 0;
let total = 0;
let best = 0;
let bestDay = 0;
const out = [];
for (let i = 0; i < q; i++) {
  if (data[pos] === 1) {
    const x = data[pos + 1];
    pos += 2;
    day++;
    total += x;
    if (x > best) {
      best = x;
      bestDay = day;
    }
    out.push(String(total));
  } else {
    pos += 1;
    out.push(best + " " + bestDay);
  }
}
process.stdout.write(out.join("\n") + "\n");
