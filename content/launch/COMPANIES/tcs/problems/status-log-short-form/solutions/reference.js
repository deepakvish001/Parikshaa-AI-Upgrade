const log = require("fs").readFileSync(0, "utf8").trim();

function shortLog(log) {
  const parts = [];
  let start = 0;
  while (start < log.length) {
    let end = start;
    let capital = false;
    const same = log[start].toLowerCase();
    while (end < log.length && log[end].toLowerCase() === same) {
      if (log[end] !== same) capital = true;
      end++;
    }
    const letter = capital ? same.toUpperCase() : same;
    let left = end - start;
    while (left > 0) {
      const size = Math.min(9, left);
      parts.push(size >= 3 ? size + letter : letter.repeat(size));
      left -= size;
    }
    start = end;
  }
  return parts.join("");
}

console.log(shortLog(log));
