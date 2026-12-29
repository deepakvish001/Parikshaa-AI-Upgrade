There are `n` payments in order; the `i`-th is `amount[i]` rupees. **Count the pairs of positions `i < j` that can be settled together.**

Two payments can be settled together when both are true:

- their positions differ by **at most `w`**;
- the sum of their amounts is **divisible by `d`**.

One payment may be part of many pairs, and equal amounts at different positions are different payments.

Write the function `countPairs(n, w, d, amount)` (in Python and C: `count_pairs`) that returns this count.
