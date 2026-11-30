const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let a = Number(data[0]);   // the amount to pay is already read

// yahan likho: loop k from 1 to 10 and pick the note d for step k (2000, 500, 200, 100, 50, 20, 10, 5, 2, 1, largest first); add a / d to a count, keep a % d as the amount still to pay, and print the count after the loop
