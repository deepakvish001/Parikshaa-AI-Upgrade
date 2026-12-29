**For each of `t` boards, print how many numbers from 1 to `n` are friends of `n`.**

`x` is a **friend** of `n` (they are **coprime**) when no number bigger than 1 divides both, that is `gcdOf(x, n) = 1`. For example, the friends of 12 are 1, 5, 7 and 11. The number 9 is not a friend of 12, because 3 divides both.

Write `countCoprime(n)`, which returns this count. `n` goes up to `10^10`, so trying every `x` with `gcdOf` is far too slow: find the prime factors of `n` with a loop that stops at the square root, and count with them.

1 is a friend of every `n`, so the answer is never 0. For `n = 1` it is 1, since `gcdOf(1, 1) = 1`. The answer can pass `2^31`, so use 64-bit integers.
