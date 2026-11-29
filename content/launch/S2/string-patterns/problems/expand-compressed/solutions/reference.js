const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x !== "");

// i is the index of a letter. j walks over the digits after it and builds the number,
// one digit at a time: num = num * 10 + digit. Then the letter is added num times,
// and the next pair starts at j, where the digits ended.
function expandWord(s) {
  let r = "";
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
    r += ch.repeat(num);
    i = j;
  }
  return r;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(expandWord(data[1 + k]));
process.stdout.write(out.join("\n") + "\n");
