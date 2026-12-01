const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// JavaScript passes numbers by value, so the helper returns the swapped pair: [a, b] = swapGullaks(a, b).
// Totals stay below 2^53 (at most about 5 * 10^13), so Numbers are exact.
function swapGullaks(a, b) {
  return [b, a];
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  let a = Number(data[pos++]);
  let b = Number(data[pos++]);
  const m = Number(data[pos++]);
  for (let i = 0; i < m; i++) {
    const c = data[pos++];
    if (c === "S") {
      [a, b] = swapGullaks(a, b);
    } else {
      const x = Number(data[pos++]);
      if (c === "A") a += x;
      else b += x;
    }
  }
  out.push(a + " " + b);
}
process.stdout.write(out.join("\n") + "\n");
