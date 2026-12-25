A dye workshop has a round rack of `N` vats, numbered `1` to `N`. All vats are empty at first. For vat `x`, its **class** is `gcd(x, N)`, which is always a divisor of `N`.

Process `q` operations in order:

- `1 g v`: pour `v` litres into **every** vat whose class is exactly `g`. Here `g` divides `N`.
- `2 r`: report the total number of litres in vats `1` to `r`, modulo `1000000007`.

Write the function `rackTotals(N, ops)` (in Python and C: `rack_totals`) that returns the answers of the operations of the second kind, in order.
