const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestStitching(earn) {
  let rest = 0, one = 0, two = 0;
  for (const money of earn) {
    [rest, one, two] = [Math.max(rest, one, two), rest + money, one + money];
  }
  return Math.max(rest, one, two);
}

console.log(bestStitching(data.slice(1)));
