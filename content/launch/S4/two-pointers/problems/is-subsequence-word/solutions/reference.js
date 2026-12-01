const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);
const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const s = data[1 + 2 * k], p = data[2 + 2 * k];
  // i walks the sign s, j walks the word p. i moves on every step, j only when s[i] is the
  // letter p needs next, so a letter of s is used at most once.
  let i = 0, j = 0;
  while (i < s.length && j < p.length) {
    if (s[i] === p[j]) j++;
    i++;
  }
  out.push(j === p.length ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
