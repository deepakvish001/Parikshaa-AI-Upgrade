const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// marks[k] = line[k] XOR line[k + 1]. Return the n tokens.
function restoreLine(n, marks) {
  let first = 0;
  for (let token = 1; token <= n; token++) first ^= token;
  for (let k = 1; k < n - 1; k += 2) first ^= marks[k];
  const line = [first];
  for (let k = 0; k < n - 1; k++) line.push(line[k] ^ marks[k]);
  return line;
}

const n = data[0];
console.log(restoreLine(n, data.slice(1, n)).join(" "));
