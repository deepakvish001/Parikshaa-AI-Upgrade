Count the codes of `n` digits that can be typed by jumping like a chess knight on a phone keypad:

```
1 2 3
4 5 6
7 8 9
  0
```

A code may start at any digit. Every next digit must be reached from the digit before it by an **L-shaped jump**: 2 keys up, down, left or right, then 1 key to the side. The jump must land on a digit. The empty corners beside `0` are not keys.

**Count the different codes of exactly `n` digits.** The count can be very large, so return it modulo `1000000007`.

Write the function `countCodes(n)` (in Python and C: `count_codes`).
