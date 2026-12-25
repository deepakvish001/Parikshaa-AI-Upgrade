const note = require("fs").readFileSync(0, "utf8").trim();

// Return [number of removed brackets, the text that is left].
function cleanNote(s) {
  const keep = new Array(s.length).fill(true);
  const waiting = [];
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(") waiting.push(i);
    else if (s[i] === ")") {
      if (waiting.length) waiting.pop();
      else keep[i] = false;
    }
  }
  for (const i of waiting) keep[i] = false;
  const text = [...s].filter((c, i) => keep[i]).join("");
  return [s.length - text.length, text];
}

const [removed, text] = cleanNote(note);
console.log(removed + "\n" + (text || "-"));
