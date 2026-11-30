const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The ticket is text: add the value of every digit character.
function textDigitSum(ticket) {
  let total = 0;
  for (let i = 0; i < ticket.length; i++) total += ticket.charCodeAt(i) - 48;
  return total;
}

// Recursion on a number: last digit + digit sum of the rest.
function digitSum(n) {
  if (n < 10) return n;
  return (n % 10) + digitSum(Math.floor(n / 10));
}

function digitalRoot(n) {
  if (n < 10) return n; // base case: one digit left
  return digitalRoot(digitSum(n));
}

function main() {
  const t = Number(data[0]);
  const out = [];
  for (let k = 0; k < t; k++) out.push(String(digitalRoot(textDigitSum(data[1 + k]))));
  process.stdout.write(out.join("\n") + "\n");
}

main();
