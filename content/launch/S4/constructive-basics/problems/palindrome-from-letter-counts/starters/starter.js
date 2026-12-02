const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(c) {
  // TODO: c[0..25] are the counts of the letters a..z. Return a palindrome that uses
  // exactly these letters, or "-1" if there is none.
  return "";
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(solve(data.slice(1 + 26 * k, 27 + 26 * k).map(Number)));
process.stdout.write(out.join("\n") + "\n");
