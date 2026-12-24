A chemist's billing app lists `n` bills in the order they were made. The cash drawer has only notes of `m` rupees.

Two bills can be **paid together without change** if their sum is divisible by `m`. The app only offers this for bills that are close: bill `i` and bill `j` with `i < j` and `j - i ≤ d`.

**Count the pairs of bills that are close and can be paid together without change.**

Write the function `countPairs(n, m, d, bill)` (in Python and C: `count_pairs`) that returns this count.
