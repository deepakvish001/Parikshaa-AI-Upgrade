const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// files[i] and limits[i] describe rack i. Return the number of stretches.
function patientWins(files, limits) {
  const seen = new Map([[0, 1]]);
  let acc = 0;
  let total = 0;
  for (let i = 0; i < files.length; i++) {
    acc ^= files[i] % (limits[i] + 1);
    const before = seen.get(acc) || 0;
    total += before;
    seen.set(acc, before + 1);
  }
  return total;
}

const n = data[0];
console.log(patientWins(data.slice(1, n + 1), data.slice(n + 1)));
