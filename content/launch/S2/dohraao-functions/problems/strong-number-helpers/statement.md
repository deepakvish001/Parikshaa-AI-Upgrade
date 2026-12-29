**For each of `t` numbers `n`, print YES if it is strong and NO if not.**

A number is **strong** when the sum of the factorials of its digits equals the number. `d!` is `1 × 2 × ... × d`, and **`0! = 1`**. 145 is strong: 1! + 4! + 5! = 1 + 24 + 120 = 145. 123 is not: 1! + 2! + 3! = 1 + 2 + 6 = 9.

Write three functions:

- `factorial(d)` returns `d!` for one digit `d`;
- `digitFactorialSum(n)` returns the sum of `factorial(d)` over all digits `d` of `n`;
- `isStrong(n)` returns true if that sum equals `n`.
