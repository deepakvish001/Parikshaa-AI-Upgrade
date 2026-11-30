const lines = require("fs").readFileSync(0, "utf8").split("\n");

// A small letter moves up by the same gap as 'a' to 'A'; anything else stays.
function toUpper(ch) {
  if (ch >= "a" && ch <= "z") return String.fromCharCode(ch.charCodeAt(0) - 97 + 65);
  return ch;
}

// A word starts at a letter that is at index 0 or has a space just before it.
function initialsOf(name) {
  let r = "";
  for (let i = 0; i < name.length; i++) {
    if (name[i] !== " " && (i === 0 || name[i - 1] === " ")) {
      if (r !== "") r += ".";
      r += toUpper(name[i]);
    }
  }
  return r;
}

const t = Number(lines[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(initialsOf(lines[1 + k].replace(/\r$/, "")));
}
process.stdout.write(out.join("\n") + "\n");
