const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function evenSum(n) {
  // Base case: below 2 there is no even number to add.
  if (n < 2) return 0;
  // An odd n is not added: the answer is the same as for n - 1, which is even.
  if (n % 2 === 1) return evenSum(n - 1);
  // Leap of faith: evenSum(n - 2) is 2 + 4 + ... + (n - 2). We add n to it.
  return n + evenSum(n - 2);
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(String(evenSum(Number(data[1 + k]))));
}
process.stdout.write(out.join("\n") + "\n");
