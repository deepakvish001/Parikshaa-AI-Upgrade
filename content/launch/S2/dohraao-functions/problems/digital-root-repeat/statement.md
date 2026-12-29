**For each of `t` ticket numbers, print the final digit and the number of rounds.**

Add the digits of `n`; if the sum has two or more digits, add its digits again, until **one digit** is left. Each addition is a **round**. `9875` → 29 → 11 → 2 gives digit 2, after 3 rounds. The ticket 7 gives 7 after 0 rounds.

Write two functions:

- `digitSum(n)` returns the sum of the digits of `n`;
- `solve(n)` calls `digitSum` until one digit is left, and prints the digit and the count of rounds.

Numbers can be up to 10^18, so use `long long` in C++ and `long` in Java.
