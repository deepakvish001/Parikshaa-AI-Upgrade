An office printed all its token digits on one long roll: a string `s` of digits. A **stretch** is one or more digits in a row, read as a decimal number. Leading zeros are allowed, so `"050"` is the number 50, and `0` is divisible by every number.

**Count the stretches whose number is divisible by `k`.** Two stretches are different if they start or end at different places, even if their digits are the same.

Write the function `countStretches(s, k)` (in Python and C: `count_stretches`) that returns the count.
