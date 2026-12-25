const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function urnReport(c, s, add, ask) {
  let level = s, spilled = 0, missed = 0;
  for (let i = 0; i < add.length; i++) {
    level += add[i];
    if (level > c) {
      spilled += level - c;
      level = c;
    }
    level -= ask[i];
    if (level < 0) {
      missed -= level;
      level = 0;
    }
  }
  return [spilled, missed];
}

const [n, c, s] = data;
console.log(urnReport(c, s, data.slice(3, 3 + n), data.slice(3 + n, 3 + 2 * n)).join(" "));
