Ramesh runs a sweet shop in Indore. He packs laddoos in boxes, and he likes a box size only if it can be split into equal rows in **exactly 3 ways**. A box of `x` laddoos can be split into equal rows of `d` laddoos exactly when `d` divides `x`. So Ramesh likes `x` only if **`x` has exactly 3 divisors**.

For example, 9 has the divisors 1, 3 and 9, so Ramesh likes it. 6 has four divisors (1, 2, 3 and 6), and 16 has five (1, 2, 4, 8 and 16), so he does not like them. 1 has only one divisor.

**For each `n`, how many numbers from 1 to `n` (both included) have exactly 3 divisors?**

Write it with two functions:

- `isPrime(n)` returns true if `n` is prime, and false otherwise;
- `countThreeDivisors(n)` returns how many numbers from 1 to `n` have exactly 3 divisors, and it should use `isPrime`.

`n` can be as big as `10^10`, so checking every number one by one is far too slow. If no number fits, print 0.
