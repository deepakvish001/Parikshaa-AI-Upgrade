const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// s: the garland, lim: 26 limits, cost: one cost per flower. Return the smallest total cost.
function trimCost(s, lim, cost) {
  let total = 0;
  const rest = [];
  for (let i = 0; i < s.length; i++) {
    if (lim[s.charCodeAt(i) - 97] === 0) total += cost[i];
    else rest.push(i);
  }
  let start = 0;
  while (start < rest.length) {
    let end = start;
    while (end < rest.length && s[rest[end]] === s[rest[start]]) end++;
    const extra = end - start - lim[s.charCodeAt(rest[start]) - 97];
    if (extra > 0) {
      const block = [];
      for (let k = start; k < end; k++) block.push(cost[rest[k]]);
      block.sort((a, b) => a - b);
      for (let k = 0; k < extra; k++) total += block[k];
    }
    start = end;
  }
  return total;
}

const s = data[0];
const lim = data.slice(1, 27).map(Number);
const cost = data.slice(27).map(Number);
console.log(String(trimCost(s, lim, cost)));
