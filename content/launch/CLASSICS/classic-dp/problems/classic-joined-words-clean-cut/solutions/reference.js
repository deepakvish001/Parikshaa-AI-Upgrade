const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return true if text can be cut into words of the list.
function canSplit(text, words) {
  const known = new Set(words);
  const ok = new Array(text.length + 1).fill(false);
  ok[0] = true;
  for (let end = 1; end <= text.length; end++) {
    for (let len = 1; len <= end && len <= 20; len++) {
      if (ok[end - len] && known.has(text.slice(end - len, end))) {
        ok[end] = true;
        break;
      }
    }
  }
  return ok[text.length];
}

console.log(canSplit(data[0], data.slice(2)) ? "yes" : "no");
