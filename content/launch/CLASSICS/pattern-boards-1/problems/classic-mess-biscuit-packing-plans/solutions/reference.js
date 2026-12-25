const data = require("fs").readFileSync(0, "utf8").trim();

// Return an array of plans; each plan holds numbers from small to large.
function factorWays(n) {
  const ways = [];
  const path = [];
  const go = (rest, low) => {
    for (let f = low; f * f <= rest; f++) {
      if (rest % f !== 0) continue;
      path.push(f);
      go(rest / f, f);
      ways.push([...path, rest / f]);
      path.pop();
    }
  };
  go(n, 2);
  return ways;
}

const ways = factorWays(Number(data));
console.log([ways.length, ...ways.map((w) => w.join(" "))].join("\n"));
