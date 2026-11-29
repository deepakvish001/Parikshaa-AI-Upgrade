const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const nums = data.slice(1, 1 + n);
// a goes first when a + b is the bigger string; both joined strings have the same length,
// so comparing them as text is comparing them as numbers.
nums.sort((a, b) => {
  const ab = a + b;
  const ba = b + a;
  return ab > ba ? -1 : ab < ba ? 1 : 0;
});
let answer = nums.join("");
if (answer[0] === "0") answer = "0";
process.stdout.write(answer + "\n");
