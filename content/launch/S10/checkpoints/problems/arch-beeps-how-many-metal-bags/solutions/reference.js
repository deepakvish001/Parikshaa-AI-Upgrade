const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// beep and opened are strings of 0 and 1. Return [fewest, most], or null.
function metalRange(n, r, beep, opened) {
  const silent = new Int32Array(n + 1);
  const last = new Int32Array(n);
  for (let i = 0; i < n; i++) silent[i + 1] = silent[i] + (beep[i] === "0" ? 1 : 0);
  let most = 0, at = -1;
  for (let i = 0; i < n; i++) {
    if (opened[i] === "0" && silent[Math.min(n, i + r + 1)] === silent[Math.max(0, i - r)]) {
      at = i;
      most++;
    }
    last[i] = at;
  }
  let fewest = 0, chosen = -1000000000;
  for (let i = 0; i < n; i++) {
    if (beep[i] === "1" && chosen < i - r) {
      chosen = last[Math.min(n - 1, i + r)];
      if (chosen < 0 || chosen < i - r) return null;
      fewest++;
    }
  }
  return [fewest, most];
}

const result = metalRange(Number(data[0]), Number(data[1]), data[2], data[3]);
console.log(result === null ? "-1" : result.join(" "));
