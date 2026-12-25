A ledger splits `p` rupees equally among `q` accounts and prints each share as a decimal number with a very long tail. The share is exactly `p / q`: nothing is rounded.

Write the digits **after** the decimal point one by one: first, second, third and so on. The list never ends. If the division finishes early, all later digits are `0`.

**Count how many of the first `k` digits after the point are equal to the digit `d`.** Digits before the point are not counted.

Write the function `countDigit(p, q, d, k)` (in Python and C: `count_digit`) that returns the count.
