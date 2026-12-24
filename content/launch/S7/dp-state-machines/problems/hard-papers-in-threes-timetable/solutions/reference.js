const data = require("fs").readFileSync(0, "utf8").trim();

function countTimetables(n) {
  const MOD = 1000000007;
  let soft = [1, 0, 0];
  let hard = [0, 0, 0];
  for (let day = 0; day < n; day++) {
    const newSoft = [0, 1, 2].map((k) => (2 * (soft[k] + hard[k])) % MOD);
    const newHard = [0, 1, 2].map((k) => soft[(k + 2) % 3]);
    soft = newSoft;
    hard = newHard;
  }
  return (soft[0] + hard[0]) % MOD;
}

console.log(countTimetables(Number(data)));
