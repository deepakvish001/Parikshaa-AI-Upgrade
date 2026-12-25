const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return true if the slip can be read as balanced brackets.
function canBalance(s) {
  let lo = 0, hi = 0;
  for (const ch of s) {
    lo += ch === "(" ? 1 : -1;
    hi += ch === ")" ? -1 : 1;
    if (hi < 0) return false;
    lo = Math.max(lo, 0);
  }
  return lo === 0;
}

console.log(data.slice(1).map((s) => (canBalance(s) ? "YES" : "NO")).join("\n"));
