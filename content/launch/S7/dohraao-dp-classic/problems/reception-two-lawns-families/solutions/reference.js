const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [people, families].
function seatGuests(A, B, s) {
  const FAR = 1000000;
  const fam = Array.from({ length: A + 1 }, () => new Int32Array(B + 1).fill(FAR));
  fam[0][0] = 0;
  for (const x of s)
    for (let a = A; a >= 0; a--)
      for (let b = B; b >= 0; b--) {
        if (a >= x) fam[a][b] = Math.min(fam[a][b], fam[a - x][b] + 1);
        if (b >= x) fam[a][b] = Math.min(fam[a][b], fam[a][b - x] + 1);
      }
  let people = 0, count = 0;
  for (let a = 0; a <= A; a++)
    for (let b = 0; b <= B; b++)
      if (fam[a][b] < FAR && (a + b > people || (a + b === people && fam[a][b] < count))) {
        people = a + b;
        count = fam[a][b];
      }
  return [people, count];
}

console.log(seatGuests(data[1], data[2], data.slice(3)).join(" "));
