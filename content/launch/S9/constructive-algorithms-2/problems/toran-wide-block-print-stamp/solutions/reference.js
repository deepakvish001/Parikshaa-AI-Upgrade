const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return a list of [p, c] presses with 1-based p, or null.
function pressPlan(n, k, s) {
  let run = 0, start = -1;
  for (let i = 0; i < n; i++) {
    run = i > 0 && s[i] === s[i - 1] ? run + 1 : 1;
    if (run >= k) {
      start = i - k + 1;
      break;
    }
  }
  if (start < 0) return null;
  const presses = [];
  for (let i = 0; i < start; i++) presses.push([i + 1, s[i]]);
  for (let end = n - 1; end >= start + k; end--) presses.push([end - k + 2, s[end]]);
  presses.push([start + 1, s[start]]);
  return presses;
}

const n = Number(data[0]);
const k = Number(data[1]);
const presses = pressPlan(n, k, data[2]);
if (presses === null) console.log(-1);
else console.log([presses.length, ...presses.map((x) => x.join(" "))].join("\n"));
