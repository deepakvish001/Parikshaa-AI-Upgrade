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

// Write bagFor(pin) below. It is called before the program reaches this place. ~
