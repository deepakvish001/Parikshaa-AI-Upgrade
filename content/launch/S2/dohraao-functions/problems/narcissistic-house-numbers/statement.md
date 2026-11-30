In a housing colony in Chandigarh, retired maths teacher Kapoor sir has a favourite game for the children on Diwali. He calls a house number **proud** if it can be made from its own digits in a special way.

Count the digits of the house number. Call that count `k`. Raise **every digit to the power `k`**, and add the results. If the sum is the house number itself, the number is proud.

For example, 153 has 3 digits, and 1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153, so 153 is proud. 1634 has 4 digits, and 1^4 + 6^4 + 3^4 + 4^4 = 1 + 1296 + 81 + 256 = 1634, so 1634 is proud too. But 154 is not proud: 1 + 125 + 64 = 190.

A house number with one digit is always proud, because 7^1 = 7.

You get `t` house numbers. **For each one, print `YES` if it is proud and `NO` if it is not.**

Write it with three small functions:

- `countDigits(n)` returns how many digits `n` has (zeros inside count, so 370 has 3 digits);
- `power(base, exp)` returns `base` raised to `exp`, with a loop;
- `digitPowerSum(n)` returns the sum of every digit raised to `countDigits(n)`, using the other two.

House numbers are at most 10^9. The sum can pass 2^31, so keep it in a 64-bit integer.
