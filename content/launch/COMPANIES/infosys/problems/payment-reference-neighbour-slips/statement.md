You get `n` payment reference codes in the order the payments arrived. **Count the slip pairs.**

Two entries are a **slip pair** when both hold:

- their positions `i < j` have `j - i ≤ k`;
- one code turns into the other by swapping **exactly one** pair of neighbouring letters that are **different**.

Two equal codes are **not** a slip pair.

Write the function `countSlips(n, k, codes)` (in Python and C: `count_slips`) that returns the count.
