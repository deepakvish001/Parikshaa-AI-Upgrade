const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function solve(data) {
  // TODO: data holds n, q, the string s, then q pairs l r.
  // Return one answer per question: the number of vowels in s[l..r].
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
