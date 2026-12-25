const note = require("fs").readFileSync(0, "utf8").trim();

function singles(ch) {
  if (ch === "*") return 9;
  return ch === "0" ? 0 : 1;
}

function doubles(first, second) {
  if (first === "*") {
    if (second === "*") return 15;
    return second <= "6" ? 2 : 1;
  }
  if (first === "1") return second === "*" ? 9 : 1;
  if (first === "2") {
    if (second === "*") return 6;
    return second <= "6" ? 1 : 0;
  }
  return 0;
}

function countReadings(note) {
  let before = 0;
  let last = 1;
  let previous = "0";
  for (const ch of note) {
    const ways = singles(ch) * last + doubles(previous, ch) * before;
    before = last;
    last = ways;
    previous = ch;
  }
  return Number.isFinite(last) ? last % 1000000007 : 0;
}

console.log(countReadings(note));
