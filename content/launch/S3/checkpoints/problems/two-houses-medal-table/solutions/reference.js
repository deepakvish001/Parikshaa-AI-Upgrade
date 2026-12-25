const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return 1 if Red is ahead, 2 if Blue is ahead, 0 for a tie.
function whoLeads(g1, s1, b1, g2, s2, b2) {
  const red = [g1, g1 + s1 + b1, s1];
  const blue = [g2, g2 + s2 + b2, s2];
  for (let i = 0; i < 3; i++) {
    if (red[i] !== blue[i]) return red[i] > blue[i] ? 1 : 2;
  }
  return 0;
}

const words = ["TIE", "RED", "BLUE"];
const out = [];
for (let i = 0; i < data[0]; i++) out.push(words[whoLeads(...data.slice(1 + 6 * i, 7 + 6 * i))]);
console.log(out.join("\n"));
