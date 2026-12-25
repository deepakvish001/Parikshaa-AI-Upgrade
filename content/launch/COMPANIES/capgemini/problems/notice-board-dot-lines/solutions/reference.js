const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the finished lines, each exactly width long.
function formatNotice(words, width) {
  const lines = [];
  const n = words.length;
  let start = 0;
  while (start < n) {
    let end = start + 1;
    let length = words[start].length;
    while (end < n && length + 1 + words[end].length <= width) {
      length += 1 + words[end].length;
      end++;
    }
    const gaps = end - start - 1;
    let text = words[start];
    if (end === n) {
      text = words.slice(start, end).join(".").padEnd(width, ".");
    } else if (gaps === 0) {
      const left = Math.floor((width - length) / 2);
      text = (".".repeat(left) + text).padEnd(width, ".");
    } else {
      const dots = width - length + gaps;
      const each = Math.floor(dots / gaps);
      const extra = dots % gaps;
      for (let i = 0; i < gaps; i++) {
        const more = lines.length % 2 === 0 ? i < extra : i >= gaps - extra;
        text += ".".repeat(each + (more ? 1 : 0)) + words[start + i + 1];
      }
    }
    lines.push(text);
    start = end;
  }
  return lines;
}

const width = Number(data[1]);
console.log(formatNotice(data.slice(2), width).join("\n"));
