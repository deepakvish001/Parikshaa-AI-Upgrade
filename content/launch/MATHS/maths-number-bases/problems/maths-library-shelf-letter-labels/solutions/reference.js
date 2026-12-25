const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the label d places after s, or "NONE".
function moveLabel(k, s, d) {
  let place = 0;
  for (const ch of s) place = place * k + (ch.charCodeAt(0) - 65) + 1;
  place += d;
  if (place < 1) return "NONE";
  let out = "";
  while (place > 0) {
    place -= 1;
    const r = place % k;
    out = String.fromCharCode(65 + r) + out;
    place = (place - r) / k;
  }
  return out;
}

const lines = [];
for (let i = 0; i < Number(data[0]); i++) {
  lines.push(moveLabel(Number(data[3 * i + 1]), data[3 * i + 2], Number(data[3 * i + 3])));
}
console.log(lines.join("\n"));
