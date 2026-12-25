const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestSpell(n, value) {
  let rest = 0, one = -1e12, two = -1e12;
  for (let i = 0; i < n; i++) {
    [rest, one, two] = [Math.max(rest, one, two), rest + value[i], one + value[i]];
  }
  return Math.max(rest, one, two);
}

console.log(bestSpell(data[0], data.slice(1)));
