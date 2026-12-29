`s` is a long string of digits. A **stretch** is one or more digits in a row, read as a decimal number. **Count the stretches whose number is divisible by `k`.**

- Leading zeros are allowed: `"050"` is the number 50, and counts too.
- `0` is divisible by every number.
- Two stretches are different if they start or end at different places, even if their digits are the same.

Write the function `countStretches(s, k)` (in Python and C: `count_stretches`) that returns the count.
