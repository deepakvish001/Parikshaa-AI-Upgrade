const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pile[i] is the roll number of the sheet at place i from the top. Return [passes, looks].
function sheetPasses(pile) {
  const n = pile.length;
  const place = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) place[pile[i]] = i + 1;
  let passes = 1, step = 1, at = 0;
  for (let roll = 1; roll <= n; roll++) {
    if ((place[roll] - at) * step < 0) {
      passes++;
      step = -step;
    }
    at = place[roll];
  }
  const last = step > 0 ? at : n + 1 - at;
  return [passes, (passes - 1) * n + last];
}

console.log(sheetPasses(data.slice(1, 1 + data[0])).join(" "));
