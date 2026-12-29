Find the expected number of tickets drawn until every school has had at least one ticket drawn.

There are `n` schools, and school `i` put `c[i]` tickets into one drum. Tickets are drawn one at a time, each remaining ticket with equal chance, and are **not put back**.

Drawing stops as soon as every school has appeared.

**Return the expected number of draws modulo `998244353`.** A fraction `P/Q` is printed as `P · Q⁻¹ mod 998244353`.

Write the function `expectedDraws(n, c)` (in Python and C: `expected_draws`).
