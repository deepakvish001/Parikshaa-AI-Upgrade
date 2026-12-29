Count the numbers from `1` to `N` that leave the screen empty.

The screen starts empty. When a digit is typed:

- if the **last digit on the screen is the same** digit, that last digit is erased (and the new one is not written),
- otherwise the new digit is written at the end.

A code is a positive whole number without leading zeros, typed digit by digit from left to right. It is a **blank code** if the screen is empty after the last digit. `1221` is blank: the screen shows `1`, then `12`, then `1`, then nothing. `1212` is not.

**Return the number of blank codes from `1` to `N`, modulo `1000000007`.** `N` can have thousands of digits, so it is given as text.

Write the function `blankCodes(n)` (in Python and C: `blank_codes`) that takes `N` as a string.
