const s = require("fs").readFileSync(0, "utf8").trim();

// s[i] is "H" or "E": the language of the caller at place i.
function fewestSwitches(s) {
  const n = s.length;
  let blocks = 1, lone = false, inner = false;
  for (let i = 0; i < n; i++) {
    const first = i === 0 || s[i - 1] !== s[i];
    const last = i === n - 1 || s[i + 1] !== s[i];
    if (i > 0 && first) blocks++;
    if (first && last) {
      lone = true;
      if (i > 0 && i < n - 1) inner = true;
    }
  }
  if (inner && blocks >= 4) return blocks - 3;
  if (lone && blocks >= 3) return blocks - 2;
  return blocks - 1;
}

console.log(fewestSwitches(s));
