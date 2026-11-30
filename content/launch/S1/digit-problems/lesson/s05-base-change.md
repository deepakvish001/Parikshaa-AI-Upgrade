In **base 10**, 250 means 2·100 + 5·10 + 0·1: each place is worth 10 times the place to its right. In base 2 (binary) it is 2 times, in base 8 (octal) 8 times, in base 16 (hex) 16 times. Hex uses the letters A = 10 to F = 15 after 0 to 9.

**Decimal to base b, by repeated division:** the digit loop with b in place of 10. For 13 in binary:

| n | n / 2 | n % 2 |
|---|---|---|
| 13 | 6 | 1 |
| 6 | 3 | 0 |
| 3 | 1 | 1 |
| 1 | 0 | 1 |

The remainders come out **last digit first**; read them bottom-up: `1101` (8 + 4 + 0 + 1 = 13).

Without arrays we cannot store them and print backwards. So Example 4 **starts from the biggest place**: find the biggest power `p` of b that is not more than n. Each round the digit is `n / p`, the rest is `n % p`, and `p / b` moves one place right. Now digits come out left to right. A digit of 10 or more prints as the letter `(char)('A' + d - 10)`.

Example 4 reads `250 16` and prints `FA` (15·16 + 10 = 250). Try `250 2` and `250 8`.

**Back to decimal:** go over the digits from the left with `value = value * b + digit`, the same step as building `rev`. For `1101`: 1, 3, 6, 13. That is your hands-on task.
