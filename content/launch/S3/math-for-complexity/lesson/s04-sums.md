Loops inside loops make sums. 2 sums cover most of them.

**1 + 2 + 3 + … + n = n(n + 1) / 2.** Write the sum 2 times, once forward and once backward, and add the columns: 1 + n, 2 + (n − 1), 3 + (n − 2), and so on. Every column is n + 1, and there are n columns, so twice the sum is n(n + 1). For n = 100 that is 100 · 101 / 2 = 5050.

This is the sum behind a loop like `for i in 0..n−1: for j in i+1..n−1`, which checks every pair once. It runs n(n − 1)/2 times: about **n²/2**, still "n²" in Big-O.

**1 + 2 + 4 + … + 2^k = 2^(k + 1) − 1.** Each power of two is 1 more than the sum of all the smaller ones: 1 + 2 + 4 = 7 = 8 − 1. So the whole sum is the next power minus 1. For k = 10 that is 2048 − 1 = 2047.

This sum says something useful: **a doubling series is dominated by its last term.** The total is less than twice the biggest term. That is why a vector that doubles its size copies each element only about 2 times on average, and why the work of a loop that halves n each round (n + n/2 + n/4 + …) is less than 2n.

> **Note:** n(n + 1) / 2 for n = 10^9 is about 5 · 10^17. Compute it in 64 bits and multiply before you divide: one of n and n + 1 is even, so the division is exact.
