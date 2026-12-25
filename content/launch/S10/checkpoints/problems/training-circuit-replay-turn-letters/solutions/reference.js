const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return "F k", "B k" or "NO".
function matchCircuit(plan, flown) {
  const n = plan.length;
  const fail = new Int32Array(n);
  for (let i = 1, k = 0; i < n; i++) {
    while (k && flown[i] !== flown[k]) k = fail[k - 1];
    if (flown[i] === flown[k]) k++;
    fail[i] = k;
  }
  const starts = (text) => {
    const found = [];
    let have = 0;
    for (let i = 0; i < text.length; i++) {
      while (have && text[i] !== flown[have]) have = fail[have - 1];
      if (text[i] === flown[have]) have++;
      if (have === n) {
        if (i - n + 1 < n) found.push(i - n + 1);
        have = fail[have - 1];
      }
    }
    return found;
  };
  const forward = starts(plan + plan);
  if (forward.length) return "F " + forward[0];
  const swap = { L: "R", R: "L", S: "S" };
  const mirror = [...plan].reverse().map((c) => swap[c]).join("");
  const backward = starts(mirror + mirror);
  if (backward.length) return "B " + (n - 1 - backward[backward.length - 1]);
  return "NO";
}

console.log(matchCircuit(data[0], data[1]));
