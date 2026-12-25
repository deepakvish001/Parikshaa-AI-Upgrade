A sweet shop notes the reference code of every UPI payment, in the order the payments arrive. Sometimes the helper types a code a second time and swaps two letters that stand next to each other.

Two entries are a **slip pair** when both of these hold:

- they are at most `k` places apart in the register (their positions `i < j` have `j - i ≤ k`);
- one code turns into the other by swapping **exactly one** pair of neighbouring letters that are **different**.

Two equal codes are **not** a slip pair. **Count the slip pairs.**

Write the function `countSlips(n, k, codes)` (in Python and C: `count_slips`) that returns the count.
