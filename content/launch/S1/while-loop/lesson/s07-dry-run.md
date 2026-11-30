**Example 5: the sum of the digits.** For 472 the answer is 4 + 7 + 2 = 13. Follow the slider: each round takes the last digit with `% 10`, adds it to `sum`, and removes it with `/ 10`.

| Round | n before | last | sum after | n after |
|---|---|---|---|---|
| 1 | 472 | 2 | 2 | 47 |
| 2 | 47 | 7 | 9 | 4 |
| 3 | 4 | 4 | 13 | 0 |
| check | 0 | – | 13 | stop |

The number of rounds equals the number of digits. The digits come out **right to left**: 2, then 7, then 4. That order matters when you build a reversed number in the digit chapter.
