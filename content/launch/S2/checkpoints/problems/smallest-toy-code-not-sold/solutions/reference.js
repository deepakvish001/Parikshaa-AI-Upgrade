const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function firstUnsold(n, k, sale) {
  const sold = new Array(k + 1).fill(0);
  for (let i = 0; i < n; i++) sold[sale[i]] = 1;
  for (let code = 1; code <= k; code++) {
    if (sold[code] === 0) return code;
  }
  return 0;
}

const [n, k] = data;
console.log(firstUnsold(n, k, data.slice(2, 2 + n)));
