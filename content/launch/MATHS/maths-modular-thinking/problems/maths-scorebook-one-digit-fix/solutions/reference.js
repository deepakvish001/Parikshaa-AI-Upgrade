const data = require("fs").readFileSync(0, "utf8").trim();

// code is a string of digits. Return the number of fixes.
function waysToFix(code) {
  const n = code.length;
  let rest = 0;
  for (let i = 0; i < n; i++) {
    const sign = (n - 1 - i) % 2 === 0 ? 1 : -1;
    rest = (rest + sign * Number(code[i]) + 11) % 11;
  }
  let count = 0;
  for (let i = 0; i < n; i++) {
    const sign = (n - 1 - i) % 2 === 0 ? 1 : -1;
    const d = Number(code[i]);
    const e = (((d - sign * rest) % 11) + 11) % 11;
    if (e <= 9 && e !== d && !(i === 0 && e === 0)) count++;
  }
  return count;
}

console.log(waysToFix(data));
