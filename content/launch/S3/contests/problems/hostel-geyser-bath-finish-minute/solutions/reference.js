const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Hot water for w minutes, none for r minutes, repeating from minute 0. Return when the bath ends, or -1.
function finishMinute(w, r, t, d) {
  if (d > w) return -1;
  const passed = t % (w + r);
  if (passed + d <= w) return t + d;
  return t - passed + w + r + d;
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(finishMinute(data[1 + 4 * i], data[2 + 4 * i], data[3 + 4 * i], data[4 + 4 * i]));
console.log(out.join("\n"));
