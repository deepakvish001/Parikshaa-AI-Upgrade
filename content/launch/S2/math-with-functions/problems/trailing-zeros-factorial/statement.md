You get numbers `n`. **For each one, how many zeros are at the end of `n!`?** Here `n!` ("n factorial") is `1 × 2 × 3 × ... × n`, and `0! = 1`. For example, `10! = 3628800` ends with 2 zeros. Only the zeros at the very end count, not the zeros in the middle. `n` can be as big as `10^18`, so nobody can write `n!` out.

Write a function `trailingZeros(n)` that returns this count. Use 64-bit integers: the answer for `n = 10^18` is `249999999999999995`.
