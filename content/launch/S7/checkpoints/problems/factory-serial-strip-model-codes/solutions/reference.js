const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countReadings(top, s) {
  let three = 0, two = 0, one = 1;
  for (let i = 0; i < s.length; i++) {
    let now = 0;
    const before = [one, two, three];
    for (let size = 1; size <= 3 && size <= i + 1; size++) {
      const start = i + 1 - size;
      if (s[start] !== "0" && Number(s.slice(start, i + 1)) <= top) now += before[size - 1];
    }
    three = two;
    two = one;
    one = now % 1000000007;
  }
  return one;
}

console.log(countReadings(Number(data[0]), data[1]));
