Lakshmi runs the lucky-draw stall at the Mysuru Dasara exhibition. Every visitor gets a token number `n`. For the second round she plays a game: the winner of round two is the token that uses **exactly the same digits** as `n`, in some other order, and is the **smallest number bigger than `n`**.

For `n = 1432`, the numbers with the digits 1, 2, 3, 4 that are bigger than 1432 are 2134, 2143, 2314, and so on; the smallest is `2134`. For `n = 4321` no arrangement of its digits is bigger, so there is no winner.

**For each `n`, print the smallest number bigger than `n` that uses exactly the same digits, or `-1` if there is none.**

- The same digits means the same digits with the same counts: `115` may become `151`, but not `155`.
- The answer has the same number of digits as `n` (a bigger number cannot start with 0).
- `n` can be as large as `10^18`, so read it as a 64-bit integer.

Write a function `nextPerm(d)` (in Python and C: `next_perm`) that changes the digit array `d` into the next arrangement in dictionary order and returns true, or returns false if `d` is already the largest arrangement. Then `nextBigger(n)` (in Python and C: `next_bigger`) uses it. C++ has `next_permutation` in its library, but here you write the steps yourself:

- find the **pivot**: the first digit from the right that is smaller than the digit after it (if there is none, return false);
- swap it with the **smallest digit to its right that is bigger than it**;
- **reverse** everything after the pivot.
