const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One walk: cur* is the streak we are in, best* is the longest streak so far (the first one on a tie).
function longestRain(rain) {
  let bestLen = 0, bestStart = 0;
  let curLen = 0, curStart = 0;
  for (let i = 0; i < rain.length; i++) {
    if (rain[i] > 0) {
      if (curLen === 0) curStart = i + 1; // a new streak starts on day i + 1
      curLen++;
      if (curLen > bestLen) {
        bestLen = curLen;
        bestStart = curStart;
      }
    } else {
      curLen = 0;
    }
  }
  return [bestLen, bestStart];
}

function main() {
  let pos = 0;
  const t = Number(data[pos++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(data[pos++]);
    const rain = new Array(n);
    for (let i = 0; i < n; i++) rain[i] = Number(data[pos++]);
    const [bestLen, bestStart] = longestRain(rain);
    out.push(bestLen + " " + bestStart);
  }
  process.stdout.write(out.join("\n") + "\n");
}

main();
