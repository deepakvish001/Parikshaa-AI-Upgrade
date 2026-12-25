A payment desk receives `n` payments, one after another. The `i`-th payment is `amount[i]` rupees. The bank settles two payments together when both of these are true:

- their positions differ by **at most `w`** (they came close to each other);
- the sum of their amounts is **divisible by `d`**.

**Count the pairs of positions `i < j` that can be settled together.** One payment may be part of many pairs, and equal amounts at different positions are different payments.

Write the function `countPairs(n, w, d, amount)` (in Python and C: `count_pairs`) that returns this count.
