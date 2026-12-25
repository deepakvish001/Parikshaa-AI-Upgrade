const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the smallest permutation of 1..n that fits the marks.
function smallestOrder(n, marks) {
  const out = [];
  const hold = [];
  for (let i = 1; i <= n; i++) {
    hold.push(i);
    if (i === n || marks[i - 1] === "R") {
      while (hold.length) out.push(hold.pop());
    }
  }
  return out;
}

const n = Number(data[0]);
console.log(smallestOrder(n, data[1] || "").join(" "));
