const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((w) => w.length > 0);

// Smallest total time to make s balanced, or -1. Answers reach 4 * 10^14 < 2^53: Numbers are exact.
function minRedrawTime(s, a, b) {
  if (s.length % 2 === 1) return -1;
  let waiting = 0; // the stack of '(' needs only its size
  let lonely = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(") waiting++;
    else if (waiting > 0) waiting--;
    else lonely++;
  }
  return b * Math.floor((lonely + 1) / 2) + a * Math.floor((waiting + 1) / 2);
}

const t = Number(data[0]);
const out = [];
let pos = 1;
for (let q = 0; q < t; q++) {
  const a = Number(data[pos]);
  const b = Number(data[pos + 1]);
  const s = data[pos + 2];
  pos += 3;
  out.push(String(minRedrawTime(s, a, b)));
}
process.stdout.write(out.join("\n") + "\n");
