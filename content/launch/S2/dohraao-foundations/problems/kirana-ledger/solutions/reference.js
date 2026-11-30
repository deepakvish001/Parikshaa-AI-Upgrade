const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function main() {
  const n = Number(data[0]);
  // The balance stays below 2^53 (at most 3·10^13), so a plain Number is exact here.
  let balance = 0;
  let bestSpend = 0;
  let bestItem = "NONE";
  for (let k = 0; k < n; k++) {
    const sign = data[1 + 3 * k], amount = Number(data[2 + 3 * k]), item = data[3 + 3 * k];
    balance += sign === "+" ? amount : -amount;
    if (sign === "-" && amount > bestSpend) { // strict >, so the first biggest spend stays
      bestSpend = amount;
      bestItem = item;
    }
  }
  process.stdout.write(balance + "\n" + bestItem + "\n");
}

main();
