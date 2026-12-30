class Ranges {
  constructor(limit) {
    // TODO: one partition, number 1, from 0 on
  }

  add(meter) {
    return null;
  }

  find(meter) {
    return 0;
  }

  scan(low, high) {
    return [];
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const ranges = new Ranges(Number(lines[1]));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, ...words] = line.split(" ");
    const numbers = words.map(Number);
    if (kind === "add") {
      const split = ranges.add(numbers[0]);
      if (split !== null) out.push(`split ${split.join(" ")}`);
    } else if (kind === "find") {
      out.push(`${numbers[0]} ${ranges.find(numbers[0])}`);
    } else {
      out.push(["scan", ...ranges.scan(...numbers)].join(" "));
    }
  }

  console.log(out.join("\n"));
}

main();
