const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countSets(n, a, b) {
  const mod = 1000000007;
  const redSum = new Array(n + 2).fill(0);
  const greenSum = new Array(n + 2).fill(0);
  redSum[1] = greenSum[1] = 1;
  let red = 1, green = 1;
  for (let i = 1; i <= n; i++) {
    red = (greenSum[i] - greenSum[Math.max(0, i - a)] + mod) % mod;
    green = (redSum[i] - redSum[Math.max(0, i - b)] + mod) % mod;
    redSum[i + 1] = (redSum[i] + red) % mod;
    greenSum[i + 1] = (greenSum[i] + green) % mod;
  }
  return (red + green) % mod;
}

console.log(countSets(data[0], data[1], data[2]));
