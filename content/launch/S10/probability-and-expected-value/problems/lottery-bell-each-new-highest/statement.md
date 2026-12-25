A lottery drum holds `n` tickets. Ticket `i` has the number `a_i`, and different tickets may carry the same number. All tickets are drawn one by one, in a random order: every order of the `n` tickets is equally likely.

The announcer rings a bell when the ticket just drawn has a number **strictly larger** than every number drawn before it. The first ticket always rings the bell.

**Find the expected number of times the bell rings**, modulo `998244353`.

The answer is a fraction `P/Q`. Print `P · Q^(-1) mod 998244353`, where `Q^(-1)` is the number that gives `1` when multiplied by `Q` under this modulus.

Write the function `bellRings(a)` (in Python and C: `bell_rings`) that returns this value.
