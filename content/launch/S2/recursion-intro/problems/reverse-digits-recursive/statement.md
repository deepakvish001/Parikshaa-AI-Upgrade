Bunty and his friends in class 6 have a secret code for numbers: **write the digits in reverse order**. The last digit comes first, then the one before it, and so on, and **every digit is kept**, zeros too. So 2026 becomes `6202`, and 1200 becomes `0021` (the two zeros at the end move to the front, and they stay).

You get `t` numbers. **For each number `n`, print its digits in reverse order, as text.**

Write it with one recursive function and no loop:

- `writeReversed(n)` writes the digits of `n`, last digit first.
- The base case is `n < 10`: one digit left, so write it and stop.
- In the recursive case, write the last digit `n % 10` first, then call `writeReversed(n / 10)` for the rest.

Numbers can be as big as `10^18`, so use 64-bit integers. The recursion is at most 19 calls deep.
