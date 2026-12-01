const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// How many times c appears in s[i ..]. Capital and small letters are different.
function countFrom(s, i, c) {
  // Base case: i == n, nothing is left, so the count is 0.
  if (i === s.length) return 0;
  const here = s[i] === c ? 1 : 0;
  // Leap of faith: countFrom(s, i + 1, c) counts c in the rest. Add this letter's 0 or 1.
  return here + countFrom(s, i + 1, c);
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const w = data[1 + 2 * k];
  const c = data[2 + 2 * k];
  out.push(String(countFrom(w, 0, c)));
}
process.stdout.write(out.join("\n") + "\n");
