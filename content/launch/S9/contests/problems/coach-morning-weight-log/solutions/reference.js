const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function weightLog(n, a, b, lo, hi) {
  const spare = n - 1 - Math.abs(a - b);
  if (spare < 0 || spare % 2 !== 0 || (spare > 0 && lo === hi)) return [];
  const log = [a];
  const step = b > a ? 1 : -1;
  while (log[log.length - 1] !== b) log.push(log[log.length - 1] + step);
  const other = b < hi ? b + 1 : b - 1;
  for (let k = 0; k < spare / 2; k++) log.push(other, b);
  return log;
}

const [n, a, b, lo, hi] = data;
const log = weightLog(n, a, b, lo, hi);
console.log(log.length ? log.join(" ") : "-1");
