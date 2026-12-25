An old printing press sets numbers with metal pieces. In its box there are `stock[d]` pieces of the digit `d`, for `d` from 0 to 9.

The press prints the serial numbers from `1` to `N`, one number at a time. Each number is written without leading zeros. After printing a number, its pieces go back into the box.

A number **can be set** if, for every digit `d`, it uses `d` at most `stock[d]` times. **How many numbers from 1 to N can be set?** Print the answer modulo `1000000007`.

Write the function `countSettable(n, stock)` (in Python and C: `count_settable`), where `n` is `N` written as a string.
