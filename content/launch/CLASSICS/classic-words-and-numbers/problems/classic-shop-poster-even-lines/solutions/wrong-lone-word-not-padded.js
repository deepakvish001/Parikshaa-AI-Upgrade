const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function build(line, letters, width, last) {
  const gaps = line.length - 1;
  if (gaps === 0 && !last) return line[0];
  if (last) return line.join(".").padEnd(width, ".");
  const spare = width - letters;
  const extra = spare % gaps;
  const each = (spare - extra) / gaps;
  const parts = [];
  for (let k = 0; k < gaps; k++) parts.push(line[k], ".".repeat(each + (k < extra ? 1 : 0)));
  parts.push(line[gaps]);
  return parts.join("");
}

// Return the lines of the poster, each exactly width characters, dots as spaces.
function justify(words, width) {
  const lines = [];
  let start = 0;
  let letters = 0;
  for (let i = 0; i < words.length; i++) {
    if (letters + words[i].length + (i - start) > width) {
      lines.push(build(words.slice(start, i), letters, width, false));
      start = i;
      letters = 0;
    }
    letters += words[i].length;
  }
  lines.push(build(words.slice(start), letters, width, true));
  return lines;
}

console.log(justify(data.slice(2), Number(data[1])).join("\n"));
