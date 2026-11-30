const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// tickets holds n - 1 different numbers from 1 to n. Return the one that is missing.
function findMissing(n, tickets) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const tickets = new Array(n - 1);
for (let i = 0; i < n - 1; i++) tickets[i] = Number(data[1 + i]);
process.stdout.write(findMissing(n, tickets) + "\n");
