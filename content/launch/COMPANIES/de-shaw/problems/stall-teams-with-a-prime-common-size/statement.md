At a village fair there are `n` sweet sellers. Seller `i` has `a[i]` laddoos. The organiser wants a team of **exactly `k` sellers**.

A team packs all its laddoos into bundles of one common size. Each seller packs only his own laddoos, and nothing may be left over. The team always picks the **largest** size that works for everyone in it. This is the greatest common divisor of their numbers.

A team is **neat** if that largest size is a **prime number**. A prime has exactly two divisors, so `1` is not a prime.

**Count the neat teams.** Two teams are different if they contain different sellers, even when the numbers of laddoos are the same. The count can be huge, so return it modulo `1000000007`.

Write the function `primeTeams(k, a)` (in Python and C: `prime_teams`).
