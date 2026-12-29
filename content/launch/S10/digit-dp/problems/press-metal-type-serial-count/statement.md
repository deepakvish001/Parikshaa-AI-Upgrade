Count the numbers from 1 to `N` that use each digit no more often than allowed.

- There are `stock[d]` metal pieces of digit `d`, for `d` from 0 to 9.
- Numbers are written without leading zeros. After printing one, its pieces go back into the box.
- A number **can be set** if, for every digit `d`, it uses `d` at most `stock[d]` times.

**How many numbers from 1 to N can be set?** Print the answer modulo `1000000007`.

Write the function `countSettable(n, stock)` (in Python and C: `count_settable`), where `n` is `N` written as a string.
