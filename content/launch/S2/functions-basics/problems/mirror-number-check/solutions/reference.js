const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;

// Take digits off the end of n one by one and put them on the end of rev.
// rev stays below 10^10, so a JavaScript number holds it exactly.
function reverseNumber(n) {
  let rev = 0;
  while (n > 0) {
    const digit = n % 10;
    rev = rev * 10 + digit;
    n = Math.floor(n / 10);
  }
  return rev;
}

// A mirror number reads the same both ways: its reverse is itself.
function isMirror(n) {
  return reverseNumber(n) === n;
}

// One test case: read one pass number, print YES or NO.
function solve(out) {
  const n = Number(data[pos++]);
  out.push(isMirror(n) ? "YES" : "NO");
}

const t = Number(data[pos++]);
const out = [];
for (let k = 0; k < t; k++) {
  solve(out);
}
process.stdout.write(out.join("\n") + "\n");
