You get `t` numbers. **For each number `n`, print `YES` if `n` is a power of two, and `NO` otherwise.** The powers of two are 1, 2, 4, 8, 16, and so on. 1 counts (`1 = 2^0`).

Write it with one recursive function and no loop:

- `isPowerOfTwo(n)` returns true or false.
- If `n = 1`, the answer is yes.
- If `n` is odd (and bigger than 1), the teams cannot be paired, so the answer is no.
- Otherwise, the answer for `n` is the answer for `n / 2`, the next round.

Numbers can be as big as `10^18`, so use 64-bit integers. The recursion is at most about 60 calls deep.
