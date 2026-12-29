You get some numbers. Sort each `n` into one of three groups using its **proper divisors**: all the numbers that divide `n`, except `n` itself. Add them up. Then:

- `n` is **PERFECT** if the sum equals `n` (6 = 1 + 2 + 3);
- `n` is **ABUNDANT** if the sum is bigger than `n` (12: 1 + 2 + 3 + 4 + 6 = 16);
- `n` is **DEFICIENT** if the sum is smaller than `n` (8: 1 + 2 + 4 = 7).

**For each number, print its group.**

Write two functions. `properDivisorSum(n)` returns the sum of the proper divisors with the pair loop up to √n. `classify(n)` compares that sum with `n` and returns the word. `n` goes up to 10^10, so a loop up to `n` is too slow.

The number 1 has no proper divisor at all. Its sum is 0, so 1 is DEFICIENT.
