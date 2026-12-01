const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x !== "");

// Walk the pairs without ever writing the long word. For each pair read the letter and
// its number (j moves over the digits: num = num * 10 + digit). If k <= num, the k-th letter
// is inside this pair. Otherwise these num letters come before it: k -= num, next pair.
// k is at most 10^14, well inside the exact range of a JavaScript number (2^53).
function kthChar(s, k) {
  const n = s.length;
  let i = 0;
  while (i < n) {
    const ch = s[i];
    let j = i + 1;
    let num = 0;
    while (j < n && s[j] >= "0" && s[j] <= "9") {
      num = num * 10 + (s.charCodeAt(j) - 48);
      j++;
    }
    if (k <= num) return ch;
    k -= num;
    i = j;
  }
  return "?";
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) out.push(kthChar(data[1 + 2 * q], Number(data[2 + 2 * q])));
process.stdout.write(out.join("\n") + "\n");
