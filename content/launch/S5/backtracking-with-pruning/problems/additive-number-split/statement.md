In the hostel mess at Jabalpur, Pinky didi keeps a strange ledger. Each day she writes a number, and from the third day on, the number is always **the sum of the two numbers before it**. One day the page got wet, and only the digits survived: all the numbers now run together as one string `s`, with no gaps.

Help her get the numbers back. **Cut `s` into at least 3 numbers so that every number from the third one on is the sum of the two before it. Print `YES` and the numbers joined by `+`, or `NO` if no such cut exists.**

- A number may not start with `0` unless it is just `0`. So `0` is fine, `05` is not.
- Every digit must be used, in order.
- The numbers can be long: with 60 digits a number can have 30 digits, far more than a 64-bit integer holds. Add them as strings of digits (Python's `int`, Java's `BigInteger` or JavaScript's `BigInt` also work).

If several cuts work, print the one whose **first number is shortest**; if there is still a tie, the one whose **second number is shortest**. Once the first two numbers are chosen, every later number is forced (it must be their sum), so this picks exactly one cut.

Write it in two parts:

- `findSplit(s)` (in Python and C: `find_split`) tries the lengths of the first two numbers in the order above, skips the ones that break the rules, and returns the first cut that works.
- `follows(a, b, pos, ...)` is recursive: `a` and `b` are the last two numbers, and the rest of `s` starts at `pos`. It computes `c = a + b`, checks that `s` continues with exactly the digits of `c`, and calls itself with `b`, `c`. Its base case is `pos` reaching the end of `s`.
