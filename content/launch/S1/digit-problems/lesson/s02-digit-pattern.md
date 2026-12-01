Take n = 40719. Two operations do all the work:

- `n % 10` gives the **last digit**: 40719 % 10 = 9.
- `n / 10` **drops** it, because integer division cuts off the fraction: 40719 / 10 = 4071.

Repeat both while `n > 0`, and every digit comes out once, **from right to left**: 9, 1, 7, 0, 4. Only the start value and the line that uses `d` change from problem to problem:

| What you want | Start | Inside the loop |
|---|---|---|
| count of digits | `count = 0` | `count++` |
| sum of digits | `sum = 0` | `sum += d` |
| biggest digit | `biggest = 0` | `if (d > biggest) biggest = d;` |
| product of digits | `prod = 1` | `prod *= d` |

Example 1 does the first three in one loop. For 40719 it prints `5 21 9`: 5 digits, 4 + 0 + 7 + 1 + 9 = 21, and 9 is the biggest. Starting `biggest` at 0 is safe, because a digit is never below 0. A product must start at 1, or it stays 0.

The loop **destroys** `n`: afterwards `n` is 0. If you still need the number, copy it first.
