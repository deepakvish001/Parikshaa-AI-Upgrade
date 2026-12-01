const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Odd length: one middle character. Even length: the two middle characters.
function middlePart(s) {
  const n = s.length;
  const mid = Math.floor(n / 2);
  if (n % 2 === 1) return s.substring(mid, mid + 1);
  return s.substring(mid - 1, mid + 1);
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(middlePart(data[1 + k]));
process.stdout.write(out.join("\n") + "\n");
