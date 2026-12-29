**Find the smallest whole booking fee `x ≥ 0` such that no round trip has a total below zero.**

- There are `n` airports and `m` one-way flights with net fares. Some are negative because of cashback, so some round trips total below zero.
- The **same** fee `x` is added to the fare of **every** flight.
- A round trip total of exactly zero is allowed.

Write `smallestFee(n, flights)` (in Python and C: `smallest_fee`).
