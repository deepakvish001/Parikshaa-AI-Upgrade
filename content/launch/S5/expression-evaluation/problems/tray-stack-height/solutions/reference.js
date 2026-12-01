const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Returns the most values ever on the stack, or -1 if the postfix line is broken.
function slotsNeeded(s) {
  let height = 0;
  let best = 0;
  for (const c of s) {
    if (c === "+" || c === "-" || c === "*" || c === "/") {
      if (height < 2) return -1;
      height -= 1; // pops two values, pushes one
    } else {
      height += 1;
      if (height > best) best = height;
    }
  }
  if (height !== 1) return -1;
  return best;
}

function main() {
  const t = Number(lines[0]);
  const out = [];
  for (let q = 0; q < t; q++) {
    const r = slotsNeeded(lines[1 + q].trim());
    out.push(r === -1 ? "INVALID" : String(r));
  }
  process.stdout.write(out.join("\n") + "\n");
}

main();
