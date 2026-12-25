const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [round, byes] for teams a and b among n teams.
function meetRound(n, a, b) {
  let x = a - 1, y = b - 1, size = n;
  let number = 1, byes = 0;
  while ((x >> 1) !== (y >> 1)) {
    if (size % 2 === 1 && (x === size - 1 || y === size - 1)) byes++;
    x >>= 1;
    y >>= 1;
    size = (size + 1) >> 1;
    number++;
  }
  return [number, byes];
}

const out = [];
for (let i = 0; i < data[0]; i++) {
  out.push(meetRound(data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]).join(" "));
}
console.log(out.join("\n"));
