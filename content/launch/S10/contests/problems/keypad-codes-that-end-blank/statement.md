The billing office of a phone company has an odd old keypad with a screen that starts empty. When you press a digit:

- if the **last digit on the screen is the same** digit, that last digit is erased (and the new one is not written),
- otherwise the new digit is written at the end.

A clerk types a code, which is a positive whole number without leading zeros, digit by digit from left to right. The code is a **blank code** if the screen is empty after the last digit. For example, `1221` is blank: the screen shows `1`, then `12`, then `1`, then nothing. `1212` is not blank.

**Count the blank codes among the numbers from `1` to `N`.** Print the count modulo `1000000007`.

`N` can have thousands of digits, so it is given as text.

Write the function `blankCodes(n)` (in Python and C: `blank_codes`) that takes `N` as a string and returns the count.
