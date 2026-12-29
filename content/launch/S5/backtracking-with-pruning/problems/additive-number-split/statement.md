Cut a string of digits into numbers where each one, from the third on, is the sum of the two before it.

**Cut `s` into at least 3 such numbers. Print `YES` and the numbers joined by `+`, or `NO` if no such cut exists.**

- A number may not start with `0` unless it is just `0`: `0` is fine, `05` is not.
- Every digit must be used, in order.
- With 60 digits a number can have 30 digits, more than a 64-bit integer holds. Add them as digit strings (Python's `int`, Java's `BigInteger` or JavaScript's `BigInt` also work).

If several cuts work, print the one whose **first number is shortest**; if still tied, the one whose **second number is shortest**. Once those two are chosen, every later number is forced.

Write two functions:

- `findSplit(s)` (in Python and C: `find_split`) tries the lengths of the first two numbers in the order above, skips those that break the rules, and returns the first cut that works.
- `follows(a, b, pos, ...)` is recursive: `a` and `b` are the last two numbers, and the rest of `s` starts at `pos`. It computes `c = a + b`, checks that `s` continues with exactly the digits of `c`, and calls itself with `b`, `c`. Base case: `pos` reaches the end of `s`.
