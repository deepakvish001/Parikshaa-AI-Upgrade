**Count the pairs of bills that are close and whose sum is divisible by `m`.**

You get `n` bills in the order they were made. Bill `i` and bill `j` with `i < j` are **close** if `j - i ≤ d`.

Such a pair can be paid together without change, since the cash drawer has only notes of `m` rupees.

Write the function `countPairs(n, m, d, bill)` (in Python and C: `count_pairs`) that returns this count.
