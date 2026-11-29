The maths club at Nikhil's school has a favourite game. The teacher writes a number `n` on the board, and the students must say **how many zeros are at the end of `n!`**.

Here `n!` ("n factorial") is `1 × 2 × 3 × ... × n`, and `0! = 1`. For example, `10! = 3628800`, which ends with 2 zeros. Only the zeros at the very end count, not the zeros in the middle.

The teacher's numbers are huge: `n` can be as big as `10^18`, so nobody can write `n!` out.

**For each `n`, print how many zeros are at the end of `n!`.**

Write a function `trailingZeros(n)` that returns this count. Use 64-bit integers: the answer for `n = 10^18` is `249999999999999995`.
