Each of `t` wheels has `n` cabin numbers in a row. **Print each row after `k` steps in its direction.**

One step turns the row by one place. Turning **left** (`L`) moves every number one place towards the start, and the first goes to the end. Turning **right** (`R`) moves every number one place towards the end, and the last comes to the front. `k` can be as big as `10^18`.

Turning one step at a time is far too slow. After `n` steps the row is back where it started, so only `k % n` steps matter.

Write the function `rotateHuge(a, k, d)`. It gets the array `a`, the counter `k` and the direction `d` (`'L'` or `'R'`), and changes `a` **in place**, in `O(n)` time. It returns nothing. The surrounding program prints `a` after the call on one line with single spaces.

`k` can be 0; then the row does not change. In C++ and Java, `k` needs a 64-bit type.
