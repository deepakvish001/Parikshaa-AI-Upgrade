// Return the letters of the decoded note.
function readNote(s) {
  const n = s.length;
  const partner = new Int32Array(n).fill(-1);
  const open = [];
  for (let j = 0; j < n; j++) {
    if (s[j] === "(") {
      open.push(j);
    } else if (s[j] === ")") {
      const i = open.pop();
      partner[i] = j;
      partner[j] = i;
    }
  }
  const out = [];
  for (let i = 0, step = 1; i < n; i += step) {
    if (partner[i] >= 0) {
      i = partner[i];
      step = -step;
    } else {
      out.push(s[i]);
    }
  }
  return out.join("");
}

const s = require("fs").readFileSync(0, "utf8").trim();
console.log(readNote(s));
