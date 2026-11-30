The maths club of Shanti Niketan Hostel plays a game called **Friendly Numbers** every Sunday. The club secretary, Tanvi, writes a number `n` on the board.

A number `x` from 1 to `n` is a **friend** of `n` when no number bigger than 1 divides both `x` and `n`. In other words, `gcdOf(x, n) = 1`. Such numbers are called **coprime** to `n`.

For example, the friends of 12 are 1, 5, 7 and 11. The number 9 is not a friend of 12, because 3 divides both.

You get `t` boards. **For each board, print how many numbers from 1 to `n` are friends of `n`.**

Write a function `countCoprime(n)` that returns this count. The numbers on the board go up to `10^10`, so trying every `x` with `gcdOf` is far too slow. Find the prime factors of `n` with a loop that stops at the square root, and use them to count.

The number 1 is a friend of every `n`, so the answer is never 0. For `n = 1` the answer is 1, because `gcdOf(1, 1) = 1`. The answer can pass `2^31`, so use 64-bit integers.
