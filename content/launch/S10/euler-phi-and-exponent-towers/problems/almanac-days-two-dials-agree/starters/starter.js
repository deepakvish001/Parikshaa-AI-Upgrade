const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mulMod(x, y, mod) {
  return (((x * Math.floor(y / 1024)) % mod) * 1024 + x * (y % 1024)) % mod;
}

function agreeingDays(a, m, c, last) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
