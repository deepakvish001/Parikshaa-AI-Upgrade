const text = require("fs").readFileSync(0, "utf8");   // the whole input as one string

// yahan likho: read T; for each question read a and b, count the primes from a to b (try divisors d while d * d <= x; 1 is not prime) with a count that starts at 0 for every question, and print the count on its own line
