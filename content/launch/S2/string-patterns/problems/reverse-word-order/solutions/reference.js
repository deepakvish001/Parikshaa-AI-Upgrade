const line = require("fs").readFileSync(0, "utf8").split("\n")[0].replace(/\r$/, "");

function reverseWords(line) {
  // Store the words first; drop the empty pieces that extra spaces make.
  const words = line.split(" ").filter((w) => w.length > 0);
  // Then walk the list from the end. A space goes only between two words.
  const r = [];
  for (let k = words.length - 1; k >= 0; k--) r.push(words[k]);
  return r.join(" ");
}

process.stdout.write(reverseWords(line) + "\n");
