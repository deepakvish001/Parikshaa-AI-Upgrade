const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One growing list per shelf. Shelf i lives in shelves[i]; box 0 is never used.
// Book numbers stay below 2^53, so plain numbers are exact.
function main() {
  let pos = 0;
  const s = Number(data[pos++]);
  const q = Number(data[pos++]);
  const shelves = [];
  for (let k = 0; k <= s; k++) shelves.push([]);
  const out = [];
  for (let k = 0; k < q; k++) {
    const kind = data[pos++];
    const i = Number(data[pos++]);
    if (kind === "add") {
      shelves[i].push(Number(data[pos++]));
    } else if (kind === "take") {
      out.push(shelves[i].length > 0 ? String(shelves[i].pop()) : "EMPTY");
    } else {
      out.push(String(shelves[i].length));
    }
  }
  process.stdout.write(out.join("\n") + "\n");
}

main();
