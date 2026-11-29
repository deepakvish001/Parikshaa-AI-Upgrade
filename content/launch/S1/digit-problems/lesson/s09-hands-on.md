**Binary back to decimal.** The input is a binary number read as an ordinary integer, like `1101`. Print its decimal value, `13`. The starter prints `value`, which is still 0. Write a digit loop:

1. Take the last digit with `% 10` (it is 0 or 1).
2. Add `digit * place` to `value`; `place` starts at 1 and doubles every round: 1, 2, 4, 8.
3. Drop the digit with `/ 10`.

Trace `1101` first: digits 1, 0, 1, 1 from the right, so 1 + 0 + 4 + 8 = 13.
