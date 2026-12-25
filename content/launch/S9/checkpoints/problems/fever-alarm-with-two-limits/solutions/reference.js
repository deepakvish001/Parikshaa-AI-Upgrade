const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// t[0..n-1] are the readings. Return [number of episodes, longest episode].
function watchAlarm(n, high, low, t) {
  let on = false;
  let run = 0;
  let episodes = 0;
  let longest = 0;
  for (const x of t) {
    if (!on && x >= high) {
      on = true;
      episodes++;
    } else if (on && x <= low) {
      on = false;
    }
    run = on ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  return [episodes, longest];
}

const [n, high, low] = data;
console.log(watchAlarm(n, high, low, data.slice(3, 3 + n)).join(" "));
