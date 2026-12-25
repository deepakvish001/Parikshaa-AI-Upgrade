const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the sorted list of all different balanced notes with the fewest brackets deleted.
function balancedNotes(s) {
  const n = s.length;
  let dropOpen = 0;
  let dropClose = 0;
  for (const ch of s) {
    if (ch === "(") dropOpen++;
    else if (ch === ")") {
      if (dropOpen) dropOpen--;
      else dropClose++;
    }
  }
  const opens = new Array(n + 1).fill(0);
  const closes = new Array(n + 1).fill(0);
  const stop = new Array(n).fill(n);
  for (let i = n - 1; i >= 0; i--) {
    opens[i] = opens[i + 1] + (s[i] === "(" ? 1 : 0);
    closes[i] = closes[i + 1] + (s[i] === ")" ? 1 : 0);
    stop[i] = i + 1 < n && s[i + 1] === s[i] ? stop[i + 1] : i + 1;
  }
  const found = new Set();
  const build = (i, depth, moreOpen, moreClose, text) => {
    if (moreOpen > opens[i] || moreClose > closes[i] || depth > closes[i] - moreClose) return;
    if (i === n) {
      found.add(text);
      return;
    }
    const ch = s[i];
    if (ch !== "(" && ch !== ")") {
      build(i + 1, depth, moreOpen, moreClose, text + ch);
      return;
    }
    const j = stop[i];
    const size = j - i;
    const can = ch === "(" ? moreOpen : moreClose;
    for (let gone = 0; gone <= Math.min(size, can); gone++) {
      const keep = size - gone;
      if (ch === "(") build(j, depth + keep, moreOpen - gone, moreClose, text + ch.repeat(keep));
      else if (keep <= depth) build(j, depth - keep, moreOpen, moreClose - gone, text + ch.repeat(keep));
    }
  };
  build(0, 0, dropOpen, dropClose, "");
  return [...found].sort();
}

const answer = balancedNotes(data[0]);
console.log([answer.length, ...answer].join("\n"));
