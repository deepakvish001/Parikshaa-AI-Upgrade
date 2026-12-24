const slip = require("fs").readFileSync(0, "utf8").trim();

function countReadings(slip) {
  let before = 0;
  let last = 1;
  for (let i = 0; i < slip.length; i++) {
    let now = slip[i] !== "0" ? last : 0;
    if (i >= 1) {
      const two = Number(slip.slice(i - 1, i + 1));
      if (two >= 10 && two <= 26) now = (now + before) % 1000000007;
    }
    before = last;
    last = now;
  }
  return last;
}

console.log(countReadings(slip));
