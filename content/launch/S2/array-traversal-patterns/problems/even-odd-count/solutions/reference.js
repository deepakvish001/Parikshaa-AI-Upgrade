const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A number is even when it leaves remainder 0 after dividing by 2. This is also true for -4 and for 0.
function countEven(a) {
  let even = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] % 2 === 0) even++;
  }
  return even;
}

// Odd means "not even": the remainder is not 0. Never test for === 1 (in JavaScript, -7 % 2 is -1).
function countOdd(a) {
  let odd = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] % 2 !== 0) odd++;
  }
  return odd;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
process.stdout.write(countEven(a) + " " + countOdd(a) + "\n");
