const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Reads the bag that starts at s[pos] (an opening bracket).
// Returns [pay, the index just after its closing bracket].
// The pay stays below 2^53, so a Number is exact. The depth is at most 2000 frames.
function parseBag(s, pos, depth) {
  pos++; // skip "("
  let weight = 0;
  while (s[pos] >= "0" && s[pos] <= "9") {
    weight = weight * 10 + (s.charCodeAt(pos) - 48);
    pos++;
  }
  let pay = weight * depth;
  // Leap of faith: parseBag reads one whole inner bag and tells us its pay and where it ends.
  while (s[pos] === "(") {
    const [inner, next] = parseBag(s, pos, depth + 1);
    pay += inner;
    pos = next;
  }
  return [pay, pos + 1]; // skip ")"
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  out.push(String(parseBag(data[1 + q], 0, 1)[0]));
}
process.stdout.write(out.join("\n") + "\n");
