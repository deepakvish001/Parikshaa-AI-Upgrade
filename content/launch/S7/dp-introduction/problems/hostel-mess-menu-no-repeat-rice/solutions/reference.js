const n = Number(require("fs").readFileSync(0, "utf8"));

function menuPlans(n) {
  let rice = 1;
  let other = 2;
  for (let day = 2; day <= n; day++) {
    [rice, other] = [other, (2 * (rice + other)) % 1000000007];
  }
  return (rice + other) % 1000000007;
}

console.log(menuPlans(n));
