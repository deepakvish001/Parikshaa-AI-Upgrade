const lines = require("fs").readFileSync(0, "utf8").split("\n");
// Letters and digits are kept; spaces and punctuation are skipped.
const keep = (c) => /[A-Za-z0-9]/.test(c);

function check(s) {
  // Positions printed are 1-based places in the original line.
  let l = 0, r = s.length - 1;
  while (l < r) {
    if (!keep(s[l])) {
      l++;
    } else if (!keep(s[r])) {
      r--;
    } else {
      if (s[l].toLowerCase() !== s[r].toLowerCase()) return "NO " + (l + 1) + " " + (r + 1);
      l++;
      r--;
    }
  }
  return "YES";
}

const t = parseInt(lines[0], 10);
const out = [];
for (let i = 1; i <= t; i++) out.push(check(lines[i].replace(/\r$/, "")));
process.stdout.write(out.join("\n") + "\n");
