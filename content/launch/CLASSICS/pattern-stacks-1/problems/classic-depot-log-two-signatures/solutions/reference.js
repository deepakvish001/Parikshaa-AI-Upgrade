const log = require("fs").readFileSync(0, "utf8").trim();

// Return the fewest marks to insert.
function fewestMarks(log) {
  let open = 0;
  let added = 0;
  for (let i = 0; i < log.length; i++) {
    if (log[i] === "(") {
      open++;
      continue;
    }
    if (log[i + 1] === ")") i++;
    else added++;
    if (open > 0) open--;
    else added++;
  }
  return added + 2 * open;
}

console.log(fewestMarks(log));
