const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;      // Number(data[pos]) is the next choice; pos++ moves on. The read loop is your job.
let orders = 0;   // how many valid orders
let bill = 0;     // the total bill in rupees

// yahan likho: in a do-while loop, read a choice; for 1, 2 or 3 add 1 order and 10, 15 or 20 rupees to the bill; ignore any other choice; stop after you read the 0; print orders and bill
