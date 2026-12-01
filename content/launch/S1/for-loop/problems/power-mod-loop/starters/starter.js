const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007n;
const a = BigInt(data[0]);   // a is a BigInt, so result * a stays exact
const b = Number(data[1]);   // number of rounds

// yahan likho: with a for loop of b rounds, multiply a BigInt result (start 1n) by a and take % MOD every round; print a^b mod 1000000007 (0^0 is 1)
