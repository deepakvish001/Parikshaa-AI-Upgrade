const data = require("fs").readFileSync(0, "utf8").trim();

// Change the array chars in place and return the new length.
function squash(chars) {
  const n = chars.length;
  let write = 0;
  let read = 0;
  while (read < n) {
    let end = read;
    while (end < n && chars[end] === chars[read]) end++;
    const run = end - read;
    chars[write] = chars[read];
    write++;
    if (run > 1) {
      for (const digit of String(run)) chars[write++] = digit;
    }
    read = end;
  }
  return write;
}

const chars = data.split("");
const length = squash(chars);
console.log(length);
console.log(chars.slice(0, length).join(""));
