Find the expected number of times a new strictly largest number appears when all tickets are drawn in random order.

A drum holds `n` tickets. Ticket `i` has the number `a_i`, and different tickets may have the same number. All are drawn one by one; every order is equally likely.

A bell rings when the ticket just drawn is **strictly larger** than every number drawn before it. The first ticket always rings it.

**Return the expected number of rings modulo `998244353`.** The answer is a fraction `P/Q`. Print `P · Q^(-1) mod 998244353`, where `Q^(-1)` is the number that gives `1` when multiplied by `Q` under this modulus.

Write the function `bellRings(a)` (in Python and C: `bell_rings`).
