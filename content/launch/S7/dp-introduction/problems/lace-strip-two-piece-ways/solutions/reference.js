const n = Number(require("fs").readFileSync(0, "utf8"));

function laceWays(n) {
  let before = 1;
  let last = 1;
  for (let length = 2; length <= n; length++) {
    [before, last] = [last, (before + last) % 1000000007];
  }
  return last;
}

console.log(laceWays(n));
