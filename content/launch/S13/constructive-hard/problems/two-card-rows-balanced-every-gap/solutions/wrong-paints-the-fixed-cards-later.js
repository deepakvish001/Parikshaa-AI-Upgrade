const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return [first row, second row] as strings.
function cardRows(k, fixed) {
  let first = fixed[0];
  let second = fixed[0];
  for (let i = 1; i <= k; i++) {
    const other = [...second].map((c) => (c === "R" ? "B" : "R")).join("");
    const plain = first + second;
    const turned = first + other;
    [first, second] = [plain, turned];
  }
  const row = [...first];
  for (let i = 1; i <= k; i++) row[2 ** (i - 1)] = fixed[i];
  first = row.join("");
  return [first, second];
}

console.log(cardRows(Number(data[0]), data[1]).join("\n"));
