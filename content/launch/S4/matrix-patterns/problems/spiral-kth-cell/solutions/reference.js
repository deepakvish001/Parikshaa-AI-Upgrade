const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), m = Number(data[1]), k = Number(data[2]);
// Cell (i, j) is token 3 + i * m + j.
const cell = (i, j) => data[3 + i * m + j];

function walk() {
  // The 4 boundaries of the part of the field that is not visited yet (0-based, inclusive).
  let top = 0, bottom = n - 1, left = 0, right = m - 1;
  let seen = 0;
  while (top <= bottom && left <= right) {
    for (let j = left; j <= right; j++) if (++seen === k) return cell(top, j);
    top++;
    for (let i = top; i <= bottom; i++) if (++seen === k) return cell(i, right);
    right--;
    if (top <= bottom) {
      for (let j = right; j >= left; j--) if (++seen === k) return cell(bottom, j);
      bottom--;
    }
    if (left <= right) {
      for (let i = bottom; i >= top; i--) if (++seen === k) return cell(i, left);
      left++;
    }
  }
  return "-1"; // the field has fewer than k cells
}

process.stdout.write(String(Number(walk())) + "\n");
