const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the row after disjoint exchanges with exactly K wrong pairs, or an empty array if impossible.
function pairSwaps(n, K) {
  const most = (n * (n - 1)) / 2;
  if (K > most || (n % 2 === 1 && n >= 3 && K === most - 1)) return [];
  const row = Array.from({ length: n }, (_, i) => i + 1);
  const swap = (i, j) => {
    const x = row[i];
    row[i] = row[j];
    row[j] = x;
  };
  let l = 0;
  let r = n - 1;
  while (K > 0) {
    const size = r - l + 1;
    if (size === 4 && (K === 2 || K === 4)) {
      if (K === 2) {
        swap(l, l + 1);
        swap(l + 2, l + 3);
      } else {
        swap(l, l + 2);
        swap(l + 1, l + 3);
      }
      break;
    }
    const smaller = ((size - 1) * (size - 2)) / 2;
    const hole = (size - 1) % 2 === 1 && size >= 4 && K === smaller - 1;
    if (K <= smaller && !hole) {
      r--;
    } else {
      swap(l, r);
      K -= 2 * size - 3;
      l++;
      r--;
    }
  }
  return row;
}

const out = [];
for (let q = 0; q < data[0]; q++) {
  const row = pairSwaps(data[1 + 2 * q], data[2 + 2 * q]);
  out.push(row.length ? row.join(" ") : "-1");
}
console.log(out.join("\n"));
