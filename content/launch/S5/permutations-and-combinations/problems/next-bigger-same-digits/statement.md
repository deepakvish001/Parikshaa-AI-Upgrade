**For each number `n`, print the smallest number bigger than `n` that uses exactly the same digits, or `-1` if there is none.** For `n = 1432`, the bigger numbers with the digits 1, 2, 3, 4 are 2134, 2143, 2314, and so on, so the answer is `2134`; for `n = 4321` there is none.

- Same digits with the same counts: `115` may become `151`, not `155`.
- The answer has as many digits as `n` (it cannot start with 0).
- `n` can be as large as `10^18`: read it as a 64-bit integer.

Write a function `nextPerm(d)` (in Python and C: `next_perm`) that changes the digit array `d` into the next arrangement in dictionary order and returns true, or returns false if `d` is already the largest. `nextBigger(n)` (in Python and C: `next_bigger`) uses it. Write the steps yourself, not with C++'s `next_permutation`:

- find the **pivot**: the first digit from the right that is smaller than the digit after it (if none, return false);
- swap it with the **smallest digit to its right that is bigger than it**;
- **reverse** everything after the pivot.
