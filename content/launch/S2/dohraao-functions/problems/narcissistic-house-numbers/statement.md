**For each of `t` house numbers, print `YES` if it is proud, else `NO`.**

Let `k` be the number of digits. A number is **proud** if the sum of **every digit raised to the power `k`** equals the number itself. 153 has 3 digits: 1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153, so 153 is proud. 1634 has 4: 1^4 + 6^4 + 3^4 + 4^4 = 1 + 1296 + 81 + 256 = 1634, so 1634 is too. 154 is not: 1 + 125 + 64 = 190. Every one-digit number is proud, since 7^1 = 7.

Write three functions:

- `countDigits(n)` returns how many digits `n` has (zeros inside count, so 370 has 3);
- `power(base, exp)` returns `base` raised to `exp`, with a loop;
- `digitPowerSum(n)` returns the sum of every digit raised to `countDigits(n)`, using the other two.

Numbers are at most 10^9. The sum can pass 2^31, so keep it in a 64-bit integer.
