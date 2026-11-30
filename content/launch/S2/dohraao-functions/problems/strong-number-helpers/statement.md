Ishaan's maths teacher in Kolkata gives a small badge to anyone who brings a **strong number** to class. A number is strong when the **sum of the factorials of its digits** is equal to the number itself.

Recall that `d!` (d factorial) is `1 × 2 × ... × d`, and that **`0! = 1`**. For example, 145 is strong, because 1! + 4! + 5! = 1 + 24 + 120 = 145. But 123 is not strong, because 1! + 2! + 3! = 1 + 2 + 6 = 9.

You get `t` numbers. **For each number `n`, print YES if it is strong and NO if it is not.**

Write it with three small functions:

- `factorial(d)` returns `d!` for one digit `d`;
- `digitFactorialSum(n)` returns the sum of `factorial(d)` over all digits `d` of `n`;
- `isStrong(n)` returns true if that sum is equal to `n`.
