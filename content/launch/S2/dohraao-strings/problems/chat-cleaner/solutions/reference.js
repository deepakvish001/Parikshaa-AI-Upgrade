const line = require("fs").readFileSync(0, "utf8").split("\n")[0].replace(/\r$/, "");

// Only 'A'..'Z' change; digits and punctuation stay as they are.
function lowerWord(w) {
  let r = "";
  for (const c of w) r += c >= "A" && c <= "Z" ? String.fromCharCode(c.charCodeAt(0) + 32) : c;
  return r;
}

const words = line.split(" ").filter((w) => w.length > 0);
process.stdout.write(words.map(lowerWord).join(" ") + "\n");
