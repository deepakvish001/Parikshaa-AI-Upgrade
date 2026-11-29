const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// Runs with i and j: j walks to the end of the run that starts at i.
function encode(word) {
  const parts = [];
  let i = 0;
  while (i < word.length) {
    let j = i;
    while (j < word.length && word[j] === word[i]) j++;
    parts.push(j - i === 1 ? word[i] : word[i] + String(j - i));
    i = j;
  }
  return parts.join("");
}

// Read a letter, then all the digits after it as one number; no digits means 1.
function decode(code) {
  const parts = [];
  let i = 0;
  while (i < code.length) {
    const letter = code[i];
    i++;
    let num = 0;
    while (i < code.length && code[i] >= "0" && code[i] <= "9") {
      num = num * 10 + (code.charCodeAt(i) - 48);
      i++;
    }
    if (num === 0) num = 1;
    parts.push(letter.repeat(num));
  }
  return parts.join("");
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const op = data[1 + 2 * k];
  const text = data[2 + 2 * k];
  out.push(op === "E" ? encode(text) : decode(text));
}
process.stdout.write(out.join("\n") + "\n");
