const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// times is sorted. Return [minutes with the light on, number of stretches].
function surgeReport(times, w, k) {
  let total = 0, stretches = 0, last = -1;
  for (let i = k - 1; i < times.length; i++) {
    const start = times[i], stop = times[i - k + 1] + w;
    if (start >= stop) continue;
    if (start > last) {
      stretches++;
      total += stop - start;
    } else {
      total += stop - last;
    }
    last = stop;
  }
  return [total, stretches];
}

const [n, w, k] = data;
console.log(surgeReport(data.slice(3), w, k).join(" "));
