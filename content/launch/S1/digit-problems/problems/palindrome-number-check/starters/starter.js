const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);   // the ticket number is already read (BigInt: it can be 10^18)

// yahan likho: keep a copy of n, build the reverse of n with a while loop (rev starts at 0n), and print YES if the reverse equals the copy, else NO
