main();

function main() {
  const words = require("fs").readFileSync(0, "utf8").split(/\s+/);
  const n = Number(words[0]);
  const count = new Map();
  const out = [];
  for (let i = 1; i <= n; i++) {
    const bag = bagFor(words[i]);
    count.set(bag, (count.get(bag) || 0) + 1);
    out.push(`${bag} ${count.get(bag)}`);
  }
  console.log(out.join("\n"));
}

var bagFor = function (pin) {
  const bags = ["NORTH", "NORTH", "WEST", "WEST", "SOUTH", "SOUTH", "EAST", "EAST", "ARMY"];
  if (!/^[1-9][0-9]{5}$/.test(pin)) return "RETURN";
  return bags[Number(pin[0]) - 1];
}
