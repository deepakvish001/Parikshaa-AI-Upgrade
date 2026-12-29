Add up, over all numbers `0, 1, 2, ..., N`, the largest number made by rearranging each one's digits.

- Every number is written with exactly `W` digits, where `W` is the number of digits of `N`. Smaller numbers get zeros in front.
- The prize of a ticket is **the largest number you can make by rearranging its `W` digits**. With `W = 3`, ticket `040` has prize `400`.

**Find the sum of all prizes, modulo `1000000007`.**

Write the function `prizeFund(n)` (in Python and C: `prize_fund`), where `n` is `N` written as a string.
