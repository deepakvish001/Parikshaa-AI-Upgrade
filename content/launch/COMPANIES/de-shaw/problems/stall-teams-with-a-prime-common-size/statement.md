There are `n` sellers and seller `i` has `a[i]` laddoos. **Count the neat teams of exactly `k` sellers, modulo `1000000007`.**

- A team packs all its laddoos into bundles of one common size. Each seller packs only his own laddoos, and nothing may be left over.
- The team takes the **largest** size that works for everyone: the greatest common divisor of their numbers.
- A team is **neat** if that size is a **prime number**. A prime has exactly two divisors, so `1` is not a prime.
- Two teams are different if they contain different sellers, even when the numbers of laddoos are the same.

Write the function `primeTeams(k, a)` (in Python and C: `prime_teams`).
